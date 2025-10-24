import { Telegraf, Markup } from "telegraf";
import { PrismaClient } from "./generated/prisma";
import { getBalanceMessage } from "./solana";

const prismaClient = new PrismaClient();

const DEFAULT_KEYBOARD = Markup.inlineKeyboard([
   Markup.button.callback("show public key", "public_key"),
   Markup.button.callback("show private key", "private_key"),
]);

export function pubKeyAction(bot: Telegraf) {
   bot.action("public_key", async (ctx) => {
      const user = await prismaClient.user.findFirst({
         where: {
            tgUserId: ctx.chat?.id.toString(),
         },
      });

      if (!user) {
         return ctx.reply("User not found. Start the bot again with /start.");
      }

      const { empty, message } = await getBalanceMessage(user.publicKey);
      return ctx.reply(
         `Your public key is ${user.publicKey}. ${empty ? "Fund your wallet to trade." : message
         }`,
         { ...DEFAULT_KEYBOARD }
      );

   });
}

export function pvtKeyAction(bot: Telegraf) {
   bot.action("private_key", async (ctx) => {
      const user = await prismaClient.user.findFirst({
         where: {
            tgUserId: ctx.chat?.id.toString(),
         },
      });

      if (!user) {
         return ctx.reply("User not found. Start the bot again with /start.");
      }

      return ctx.reply(`Your private key is ${user.privateKey}`, {
         ...DEFAULT_KEYBOARD,
      });
   });
};
