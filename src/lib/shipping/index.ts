/**
 * ReadShelf Shipping Provider Abstraction
 * 
 * Supports Manual Shipping (seller enters courier name + tracking number)
 * and provides a stub for Shiprocket API integration.
 */

export interface TrackingInfo {
  carrier: string;
  trackingNumber: string;
  trackingUrl?: string;
  status: 'PENDING' | 'DISPATCHED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED';
  estimatedDeliveryDate?: Date;
  statusDescription?: string;
}

export interface ShippingProvider {
  name: string;
  generateTrackingUrl(carrier: string, trackingNumber: string): string;
  verifyTracking(carrier: string, trackingNumber: string): Promise<TrackingInfo>;
}

/**
 * Manual Shipping Provider: Currently active implementation.
 * Seller supplies their chosen registered courier and tracking ID.
 */
export class ManualShippingProvider implements ShippingProvider {
  name = "Manual / Direct Courier";

  generateTrackingUrl(carrier: string, trackingNumber: string): string {
    const cleanNum = trackingNumber.trim();
    const c = carrier.toLowerCase();

    if (c.includes('india post') || c.includes('speed post')) {
      return `https://www.indiapost.gov.in/_layouts/15/dop.portal.tracking/trackconsignment.aspx`;
    }
    if (c.includes('delhivery')) {
      return `https://www.delhivery.com/track/package/${cleanNum}`;
    }
    if (c.includes('blue dart')) {
      return `https://www.bluedart.com/tracking?trackNumber=${cleanNum}`;
    }
    if (c.includes('dtdc')) {
      return `https://www.dtdc.in/tracking/shipment-tracking.asp?refNo=${cleanNum}`;
    }
    if (c.includes('shadowfax')) {
      return `https://tracker.shadowfax.in/#/track/${cleanNum}`;
    }
    if (c.includes('xpressbees')) {
      return `https://www.xpressbees.com/track?awb=${cleanNum}`;
    }

    return `https://www.google.com/search?q=${encodeURIComponent(`${carrier} tracking ${cleanNum}`)}`;
  }

  async verifyTracking(carrier: string, trackingNumber: string): Promise<TrackingInfo> {
    return {
      carrier,
      trackingNumber,
      trackingUrl: this.generateTrackingUrl(carrier, trackingNumber),
      status: 'DISPATCHED',
      statusDescription: `Dispatched via ${carrier}. Tracking ID: ${trackingNumber}`,
    };
  }
}

/**
 * Shiprocket Adapter Stub: Ready for automated label generation & webhooks.
 */
export class ShiprocketShippingProvider implements ShippingProvider {
  name = "Shiprocket Automated Fulfillment";

  generateTrackingUrl(carrier: string, trackingNumber: string): string {
    return `https://shiprocket.co/tracking/${trackingNumber}`;
  }

  async verifyTracking(carrier: string, trackingNumber: string): Promise<TrackingInfo> {
    // Stub implementation for automated courier APIs
    return {
      carrier: carrier || "Shiprocket Express",
      trackingNumber,
      trackingUrl: this.generateTrackingUrl(carrier, trackingNumber),
      status: 'IN_TRANSIT',
      statusDescription: "Shipment in transit via Shiprocket courier network",
    };
  }
}

export const defaultShippingProvider = new ManualShippingProvider();
