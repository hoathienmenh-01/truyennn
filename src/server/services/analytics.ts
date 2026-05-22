// Analytics service
// Track events for business intelligence

interface AnalyticsEvent {
  event: string;
  userId?: string;
  properties?: Record<string, unknown>;
  timestamp?: string;
}

export async function trackEvent(event: AnalyticsEvent): Promise<void> {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId) {
    // Mock tracking in development
    if (process.env.NODE_ENV === "development") {
      console.log(`[ANALYTICS] ${event.event}`, event.properties);
    }
    return;
  }

  try {
    await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${gaId}&api_secret=${process.env.GA_API_SECRET || ""}`,
      {
        method: "POST",
        body: JSON.stringify({
          client_id: event.userId || "anonymous",
          events: [
            {
              name: event.event,
              params: {
                ...event.properties,
                engagement_time_msec: 100,
              },
            },
          ],
        }),
      }
    );
  } catch (error) {
    console.error("Analytics track error:", error);
  }
}

// Predefined events
export async function trackPageView(path: string, userId?: string): Promise<void> {
  await trackEvent({
    event: "page_view",
    userId,
    properties: { page_path: path },
  });
}

export async function trackProductView(
  productId: string,
  productName: string,
  userId?: string
): Promise<void> {
  await trackEvent({
    event: "view_item",
    userId,
    properties: {
      item_id: productId,
      item_name: productName,
    },
  });
}

export async function trackAddToCart(
  productId: string,
  productName: string,
  price: number,
  quantity: number,
  userId?: string
): Promise<void> {
  await trackEvent({
    event: "add_to_cart",
    userId,
    properties: {
      item_id: productId,
      item_name: productName,
      price,
      quantity,
    },
  });
}

export async function trackPurchase(
  orderId: string,
  total: number,
  items: { id: string; name: string; price: number; quantity: number }[],
  userId?: string
): Promise<void> {
  await trackEvent({
    event: "purchase",
    userId,
    properties: {
      transaction_id: orderId,
      value: total,
      currency: "VND",
      items: items.map((item) => ({
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    },
  });
}

export async function trackSearch(
  searchTerm: string,
  resultsCount: number,
  userId?: string
): Promise<void> {
  await trackEvent({
    event: "search",
    userId,
    properties: {
      search_term: searchTerm,
      results_count: resultsCount,
    },
  });
}