/**
 * Stripe Integration Service
 * Handles Stripe checkout and subscription management
 */

interface CheckoutSessionParams {
  priceId: string;
  successUrl?: string;
  cancelUrl?: string;
}

/**
 * Creates a Stripe checkout session
 * @param params - Checkout session parameters
 * @returns Promise with checkout session URL
 */
export async function createCheckoutSession({
  priceId,
  successUrl = `${window.location.origin}/success`,
  cancelUrl = `${window.location.origin}/pricing`
}: CheckoutSessionParams): Promise<string> {
  try {
    // In a real implementation, this would call your backend API
    // which would then create a Stripe checkout session
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId,
        successUrl,
        cancelUrl,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const { url } = await response.json();
    return url;
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
}

/**
 * Redirects to Stripe checkout
 * @param priceId - Stripe price ID
 */
export async function redirectToCheckout(priceId: string): Promise<void> {
  try {
    const checkoutUrl = await createCheckoutSession({ priceId });
    window.location.href = checkoutUrl;
  } catch (error) {
    console.error('Error redirecting to checkout:', error);
    alert('Failed to start checkout. Please try again.');
  }
}

/**
 * Creates a customer portal session for managing subscriptions
 * @returns Promise with portal session URL
 */
export async function createPortalSession(): Promise<string> {
  try {
    const response = await fetch('/api/create-portal-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to create portal session');
    }

    const { url } = await response.json();
    return url;
  } catch (error) {
    console.error('Error creating portal session:', error);
    throw error;
  }
}

/**
 * Redirects to Stripe customer portal
 */
export async function redirectToPortal(): Promise<void> {
  try {
    const portalUrl = await createPortalSession();
    window.location.href = portalUrl;
  } catch (error) {
    console.error('Error redirecting to portal:', error);
    alert('Failed to open customer portal. Please try again.');
  }
}
