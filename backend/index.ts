
import { Telegraf, Markup } from "telegraf";
import { PrismaClient } from "./generated/prisma";
import { Connection, Keypair } from "@solana/web3.js";
import { getBalanceMessage } from "./solana";
import { pubKeyAction, pvtKeyAction } from "./botActions";

const prismaClient = new PrismaClient();

const bot = new Telegraf(process.env.BOT_TOKEN!);

const DEFAULT_KEYBOARD = Markup.inlineKeyboard([
   Markup.button.callback("show public key", "public_key"),
   Markup.button.callback("show private key", "private_key"),
]);

bot.start(async (ctx) => {
   const existingUser = await prismaClient.user.findFirst({
      where: {
         tgUserId: ctx.chat.id.toString(),
      },
   });

   if (existingUser) {
      const { empty, message } = await getBalanceMessage(existingUser.publicKey);
      ctx.reply(
         `Hello! Welcome to sol-bot. Here is your existing public key:
${existingUser.publicKey}
${empty ? "Your wallet is empty — deposit some SOL to trade." : message}`,
         { ...DEFAULT_KEYBOARD }
      );
   } else {
      const keyPair = Keypair.generate();
      await prismaClient.user.create({
         data: {
            tgUserId: ctx.chat.id.toString(),
            privateKey: Buffer.from(keyPair.secretKey).toString("base64"),
            publicKey: keyPair.publicKey.toBase58(),
         },
      });

      ctx.reply(
         `Hello! Welcome to sol-bot. A new wallet has been created for you:
${keyPair.publicKey.toBase58()}
Deposit some SOL to start trading.`,
         { ...DEFAULT_KEYBOARD }
      );
   }
});

pubKeyAction(bot);
pvtKeyAction(bot);

bot.launch();
