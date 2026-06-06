import { apiFootball } from './src/lib/api-football.ts';

async function test() {
  try {
    const res = await apiFootball('/fifa/rankings'); // guessing the endpoint
    console.log(res);
  } catch (e) {
    console.log("Error:", e.message);
  }
}
test();
