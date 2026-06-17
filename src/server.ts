import express, { Express, Request, Response } from 'express';
import { WebhookListener, WebhookPayload } from './integrations/webhookListener';
import { WalletRouterClient, initializeRouterClient } from './integrations/walletRouterClient';
import { handleComplianceIngestion } from './index';
import { routerConfig } from './config/router.config';

export async function setupWebhookServer(): Promise<Express> {
  const app = express();
  app.use(express.json());

  const webhookListener = new WebhookListener(routerConfig.webhookSecret);
  const routerClient = await initializeRouterClient(
    routerConfig.mainRouterContractId
  );

  // Register compliance ingestion handler
  webhookListener.registerHandler('reward.distributed', handleComplianceIngestion);

  // Webhook endpoint
  app.post(routerConfig.webhookPath, async (req: Request, res: Response) => {
    try {
      const payload: WebhookPayload = req.body;
      await webhookListener.handleWebhook(payload);
      res.json({ success: true, message: 'Compliance processed' });
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  });

  // Health check
  app.get('/health', (req: Request, res: Response) => {
    res.json({
      status: 'healthy',
      router: routerClient.getContractId(),
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}

export function startServer(port: number = routerConfig.webhookPort): void {
  setupWebhookServer().then((app) => {
    app.listen(port, () => {
      console.log(
        `🚀 Compliance Engine webhook server listening on port ${port}`
      );
      console.log(
        `📍 Webhook path: ${routerConfig.webhookPath}`
      );
    });
  });
}
