//TODO Add loading and error components?
import { LookupDataTable } from '@/components/lookup';
import { GolferApi, LookupGolferApi } from '@/components/fetchdata/apis';
import Lookup from '../../../components/lookup/LookupPage';
import { captainGhinNumber } from '@/store';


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

async function fetchGolfers(token, last_name, first_name, state) {
  const res = await LookupGolferApi.lookupGolfer(
    token,
    last_name,
    first_name,
    state
  );
  if (!res.status === 200) {
    throw new Error('Failed to lookup golfers');
  }

  return res.data;
}

export default async function LookupGolfer({ searchParams }) {
  const ghinNumber = searchParams.ghinNumber;
  const password = searchParams.password;
  const last_name = searchParams.last_name;
  const first_name = searchParams.first_name ? searchParams.first_name : null;
  const state = searchParams.state ? searchParams.state : null;
  const token = await fetchToken(password, ghinNumber);
  const golferData = await fetchGolfers(token, last_name, first_name, state);

  return (
    <LookupDataTable
      last_name={last_name}
      first_name={first_name}
      golfers={golferData.golfers}
    />
  );
}
