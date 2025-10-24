
const JUP_URL = `https://lite-api.jup.ag`

export async function getQuote(mint: string, qty: number) {
   const url = `${JUP_URL}/swap/v1/quote`;
   const options = { method: 'GET', body: undefined };

   try {
      const response = await fetch(url, options);
      const data = await response.json();
      console.log(data);
   } catch (error) {
      console.error(error);
   }
}

export async function swap(mint: string, qty: number) {

}
