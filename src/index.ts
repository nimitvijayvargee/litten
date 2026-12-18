import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token || !signingSecret) {
    throw new Error('SLACK_BOT_TOKEN and SLACK_SIGNING_SECRET must be set');
}

const app = new App({
    token,
    signingSecret,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            let timestamp = (await say(`Welcome to the channel, <@${event.user}>!`)).ts;
            app.logger.info(`Welcomed user ${event.user} to channel ${event.channel}`);
            await app.client.reactions.add({
                token,
                name: 'wave',
                channel: event.channel,
                timestamp: timestamp,})
        }
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info('slack app online!');
})();