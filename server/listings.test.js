import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import sharp from 'sharp';
import { sellerRouter, sanitizePhoto } from './routes/listings.js';
import { checkStep, validISBN } from '../src/lib/listing.js';

test('ISBN checksums, manual entries and pricing', () => {
  for (const isbn of ['0-306-40615-2', '9780306406157']) assert.ok(validISBN(isbn));
  for (const isbn of ['0-306-40615-3', '9780306406159','abc']) assert.ok(!validISBN(isbn));
  assert.equal(checkStep(0,{isbn:'',title:'Title',author:'Author',genre:'fiction',format:'Paperback'}),'');
  for (const price of ['0','-10','1e2','10.999','5001']) assert.ok(checkStep(3,{price}));
  assert.ok(checkStep(3,{price:'20',mrp:'19'}));
  assert.equal(checkStep(3,{price:'10.50'}),'');
});

test('rejects malformed files and unsupported image types', async () => {
  await assert.rejects(sanitizePhoto('data:image/png;base64,YQ=='));
  await assert.rejects(sanitizePhoto('data:image/svg+xml;base64,YQ=='));
});

test('authenticated publication, retries and ownership with isolated storage', async t => {
  const users = [];
  let row, book, writes = 0;
  const db = {
    user: {
      create: ({data}) => {
        const user = {...data,id:String(users.length)};
        users.push(user);
        return user;
      },
      findUnique: ({where,select}) => {
        const user = users.find(u=>u.id === where.id || u.email === where.email);
        return select ? {id:user.id,name:user.name} : user;
      },
      update: () => {},
    },
    sellerProfile: {upsert: ({create}) => ({...create,id:'seller'})},
    category: {findUnique: () => ({id:'genre'})},
    book: {create: ({data}) => book = {...data,id:'book'},update: () => {}},
    listing: {
      findFirst: ({where}) => where.seller.userId === '0' && where.id === row?.id ? row : null,
      count: () => 0,
      create: ({data}) => { writes++; return row = {...data,book}; },
      aggregate: () => ({_min:{pricePaise:row.pricePaise},_count:1}),
    },
    $transaction: fn => fn(db),
  };
  const app = express().use(sellerRouter(db));
  const server = app.listen(0,'127.0.0.1');
  t.after(()=>server.close());
  await new Promise(resolve=>server.once('listening',resolve));
  let cookie = '';
  const request = (path,body) => fetch('http://127.0.0.1:'+server.address().port+'/'+path,{
    method:body?'POST':'GET',headers:{cookie,'Content-Type':'application/json','X-ReadShelf':'1'},
    body:JSON.stringify(body),
  });
  async function signup(email) {
    const password='LocalTest123';
    const response=await request('signup',{email,password,confirmPassword:password,name:'Test Reader'});
    assert.equal(response.status,200);
    cookie=response.headers.get('set-cookie').split(';')[0];
  }
  assert.equal((await request('listings',{})).status,401);
  await signup('first@example.test');
  const photos = await Promise.all(['blue','red'].map(async background=>'data:image/png;base64,'+
    (await sharp({create:{width:90,height:120,channels:3,background}}).png().toBuffer()).toString('base64')));
  const data = {
    id:crypto.randomUUID(),title:'Title',author:'Author',genre:'fiction',format:'Paperback',
    publisher:'',isbn:'',pages:'',description:'',condition:'GOOD',notes:'',price:'125.50',mrp:'',photos,
    profile:{displayName:'Test Reader',phone:'9000000000',state:'Delhi',city:'Delhi',
      streetAddress:'Sample Road',pinCode:'110001',agreedToAgreement:true},
  };
  for (const bad of [{price:'0'},{photos:[photos[0],photos[0]]},{profile:{}},{condition:'invalid'}])
    assert.equal((await request('listings',{...data,...bad})).status,400);
  const response=await request('listings',data);
  assert.equal(response.status,201,await response.text());
  assert.equal(row.pricePaise,12550);
  assert.equal((await request('listings',data)).status,200);
  assert.equal(writes,1);
  const path='listings/'+data.id;
  assert.match((await (await request(path)).json()).photos[0],/^data:image\/webp/);
  await signup('second@example.test');
  assert.equal((await request(path)).status,404);
  await request('logout',{});
  assert.equal((await request(path)).status,401);
});
