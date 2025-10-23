
import { Telegraf } from "telegraf";
import { PrismaClient } from "./generated/prisma"
import { Keypair } from "@solana/web3.js";

const prismaClient = new PrismaClient();

const bot = new Telegraf(process.env.BOT_TOKEN!)


bot.start(async (ctx) => {
  const existingUser = await prismaClient.user.findFirst({
    where: {
      tgUserId: ctx.chat.id.toString(),
    },
  })

  if (existingUser) {
    ctx.reply(`hello welcome to sol-bot here is your existing public key
    ${existingUser.publicKey}
   `)

  } else {
    const keyPair = Keypair.generate()
    await prismaClient.user.create({
      data: {
        tgUserId: ctx.chat.id.toString(),
        privateKey: Buffer.from(keyPair.secretKey).toString("base64"),
        publicKey: keyPair.publicKey.toBase58(),
      }
    })

    const publicKey = keyPair.publicKey.toString()
    ctx.reply(`hello welcome to sol-bot here is your new public key
    ${publicKey}`)
  }

}

)

bot.launch()

