/* ===== کانال بازی رباتی در تلگرام و بله ===== */
const TG='https://t.me/GameRoboto1',BALE='https://ble.ir/gameroboto';
const roboArt=`<path d="M100 34V14" stroke="#8fa6b5" stroke-width="7"/><circle class="tgl" cx="100" cy="12" r="10" fill="#e8483b"/><path d="M44 34H156V108H44Z" fill="var(--c)"/><path d="M44 96H156V108H44Z" fill="var(--d)"/><path d="M30 54H44V88H30ZM156 54H170V88H156Z" fill="#8fa6b5"/><path d="M56 46H144V92H56Z" fill="#12283a"/><path class="tge" d="M70 56H86V72H70ZM114 56H130V72H114Z" fill="#5fe0d0"/><path d="M78 80H86V86H114V80H122V88H114H86H78Z" fill="#5fe0d0"/><path d="M82 108H118V118H82Z" fill="#8fa6b5"/><path d="M54 118H146V178H54Z" fill="#22435c"/><path d="M54 166H146V178H54Z" fill="#17324a"/><path d="M36 122H54V150H36Z" fill="#8fa6b5"/><path d="M146 126L176 100L186 112L156 142H146Z" fill="#8fa6b5"/><path d="M28 148H56V162H28Z" fill="var(--c)"/><path d="M66 178H90V194H66ZM110 178H134V194H110Z" fill="#8fa6b5"/><path d="M58 190H94V202H58ZM106 190H142V202H106Z" fill="#12283a"/>`;
const CH={
  tg:[TG,'تلگرام','<path d="M72 146L130 124L119 170L101 157L92 167L90 151Z" fill="#fff"/><path d="M90 151L130 124L101 157L92 167Z" fill="#a9d8f3"/>'],
  bl:[BALE,'بله','<path d="M74 126H126V158H102L88 170V158H74Z" fill="#fff"/><path d="M84 138H92V146H84ZM96 138H104V146H96ZM108 138H116V146H108Z" fill="#1f8a68"/>']};
/* دو ربات کوچک: آبی برای تلگرام، سبز برای بله */
const robo=(k,box='20 0 174 204')=>`<svg viewBox="${box}" class="robo ${k}" aria-hidden="true">${roboArt}${CH[k][2]}</svg>`;
const chA=u=>`href="${u}" target="_blank" rel="noopener noreferrer"`;
const chip=k=>`<a class="tgb ${k}" ${chA(CH[k][0])} aria-label="کانال بازی رباتی در ${CH[k][1]}">${robo(k)}<span>${CH[k][1]}</span></a>`;
/* دو لینک کوچک و جدا */
const chBtns=()=>`<span class="chb">${chip('tg')}${chip('bl')}</span>`;
const TGT={win:'مرحلهٔ بعد: کانال بازی رباتی',send:'تا کارآگاه دنبال گنج است، به ربات‌ها سر بزن',album:'ربات‌ها یک هم‌تیمی کم دارند',menu:'کانال بازی رباتی',home:'کانال بازی رباتی'};
const tgCard=k=>`<aside class="tgc"><small>${TGT[k]}</small>${chBtns()}</aside>`;
