import Whop from '@whop/sdk';

export const whop = new Whop({
  apiKey: process.env.WHOP_API_KEY,
  appID: process.env.NEXT_PUBLIC_WHOP_APP_ID,
});

// Helper function to verify user session
export async function verifySession(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) return null;
    
    const token = authHeader.replace('Bearer ', '');
    const { userId } = await whop.verifyUserToken(token);
    return userId;
  } catch (error) {
    console.error('Session verification failed:', error);
    return null;
  }
}
