
import { Telegraf } from "telegraf";
import { message } from "telegraf/filters";


const bot = new Telegraf(process.env.BOT_TOKEN!)

bot.start((ctx) => {
  ctx.reply(` my name is raj manish sahu and fuck you becuase you are a bitch
${ctx.message.chat.id}`)

})

console.log(process.env.BOT_TOKEN)

bot.launch()

function homepage() {
  const myname = "raj manish sahu "
  console.log(myname)

}

