import { waitForEvenAppBridge } from '@evenrealities/even_hub_sdk';

async function main() {
  const bridge = await waitForEvenAppBridge();

  // Show startup screen
  await bridge.createStartUpPageContainer({
    containers: [
      {
        type: 'TextContainer',
        text: 'Protelynx G2 Plugins',
        align: 'center',
      },
      {
        type: 'TextContainer', 
        text: 'Tap to select plugin',
        align: 'center',
      },
    ],
  });

  // Listen for input events (taps, swipes, R1 ring gestures)
  bridge.onEvenHubEvent((event) => {
    console.log('Event received:', event);
    // TODO: Route to active plugin
  });
}

main().catch(console.error);
