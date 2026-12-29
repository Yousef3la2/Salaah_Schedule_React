import { useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SalaahCards from './SalaahCards';
import GovernorateSelector from './GovernorateSelector';
import governorates from './governorates';
import { getTimings, calculateNextPrayer } from './prayerLogic';
import moment from 'moment';
import "moment/dist/locale/ar-ly";

moment.locale("ar-ly"); // Egyptian month names with 0-9 digits

const NO_TIMINGS = { Fajr: "", Dhuhr: "", Asr: "", Maghrib: "", Isha: "" };

export default function MainContent() {
    const [salaahTimings, setTimings] = useState(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const [governorate, setGovernorate] = useState(governorates[0]);
    const [now, setNow] = useState(moment());

    useEffect(() => {
        const intervalId = setInterval(() => setNow(moment()), 1000);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        let current = true; // a slow answer for the previous governorate is ignored
        setTimings(null);
        setFailed(false);
        getTimings(governorate)
            .then((timings) => current && setTimings(timings))
            .catch(() => current && setFailed(true));
        return () => { current = false; };
    }, [governorate, attempt]);

    const next = salaahTimings && calculateNextPrayer(salaahTimings);

    return (
        <>
            <header>
                <Grid container>
                    <Grid item xs={6}>
                        <div>
                            <h2>{now.format("MMM Do YYYY | h:mm:ss")}</h2>
                            <h1>{governorate.displayName}</h1>
                        </div>
                    </Grid>
                    <Grid item xs={6}>
                        <div>
                            {next && <h2>متبقي حتي صلاة {next.upcomingPrayer.name}</h2>}
                            {next && <h1>{next.remainingTime}</h1>}
                            {!next && !failed && <h2 role="status">جارٍ تحميل المواقيت...</h2>}
                        </div>
                    </Grid>
                </Grid>
            </header>

            <Divider style={{ borderColor: "white", opacity: "0.2" }} />

            {failed ? (
                <Stack role="alert" alignItems="center" spacing={2} style={{ marginTop: 40 }}>
                    <h2>تعذر تحميل مواقيت الصلاة. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.</h2>
                    <Button variant="contained" sx={{ fontFamily: "inherit" }} onClick={() => setAttempt(attempt + 1)}>إعادة المحاولة</Button>
                </Stack>
            ) : (
                <SalaahCards salaahTimings={salaahTimings ?? NO_TIMINGS} />
            )}

            <Stack direction="row" justifyContent={"center"} style={{ marginTop: 40 }}>
                <GovernorateSelector selected={governorate} onSelect={setGovernorate} />
            </Stack>
        </>
    );
}
