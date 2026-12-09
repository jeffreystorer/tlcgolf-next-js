//TODO Add loading and error components?
import { ScoresDynamic } from '@/app/(home)/scores/scoresdynamic';
import { GolferApi, ScoresApi } from '@/components/fetchdata/apis';


async function fetchToken(password, ghinNumber) {
  console.log('fetchToken called with password:', password, 'and ghinNumber:', ghinNumber);
  try {
    const res = await GolferApi.login(password, ghinNumber);
    return res.data.golfer_user.golfer_user_token;
  } catch (error) {
    // axios throws on any non-2xx status; log what GHIN said about the 400
    console.error(
      'GHIN login failed:',
      error.response?.status,
      JSON.stringify(error.response?.data),
      '| password received:',
      typeof password,
      'length',
      password?.length,
      '| ghinNumber:',
      JSON.stringify(ghinNumber),
    );
    throw new Error('Failed to fetch token');
  }
}

async function fetchScores(token, golfer_id) {
  const res = await ScoresApi.scores(token, golfer_id);
  if (!res.status === 200) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error('Failed to get scores');
  }

  return res.data;
}

export default async function Page({ searchParams }) {
  console.log('Page called with searchParams:', searchParams);
  const password = searchParams.password;
  const ghinNumber = searchParams.ghinNumber ? searchParams.ghinNumber : '0';
  const golfer_id = searchParams.golfer_id ? searchParams.golfer_id : '0';
  const token = await fetchToken(password, ghinNumber);
  const scores = await fetchScores(token, golfer_id);

  return <ScoresDynamic golfer_id={golfer_id} scores={scores} />;
}
