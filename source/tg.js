/* ===== کانال بازی رباتی در تلگرام و بله ===== */
const TG='https://t.me/GameRoboto1',BALE='https://ble.ir/gameroboto';
const roboArt=`<path d="M100 34V14" stroke="#8fa6b5" stroke-width="7"/><circle class="tgl" cx="100" cy="12" r="10" fill="#e8483b"/><path d="M44 34H156V108H44Z" fill="#ffc93c"/><path d="M44 96H156V108H44Z" fill="#d99a1e"/><path d="M30 54H44V88H30ZM156 54H170V88H156Z" fill="#8fa6b5"/><path d="M56 46H144V92H56Z" fill="#12283a"/><path class="tge" d="M70 56H86V72H70ZM114 56H130V72H114Z" fill="#5fe0d0"/><path d="M78 80H86V86H114V80H122V88H114H86H78Z" fill="#5fe0d0"/><path d="M82 108H118V118H82Z" fill="#8fa6b5"/><path d="M54 118H146V178H54Z" fill="#3a8fc4"/><path d="M54 166H146V178H54Z" fill="#256b97"/><path d="M36 122H54V150H36Z" fill="#8fa6b5"/><path d="M146 126L176 100L186 112L156 142H146Z" fill="#8fa6b5"/><path d="M28 148H56V162H28Z" fill="#ffc93c"/><path d="M66 178H90V194H66ZM110 178H134V194H110Z" fill="#8fa6b5"/><path d="M58 190H94V202H58ZM106 190H142V202H106Z" fill="#12283a"/><path d="M76 144L126 126L117 164L101 154L93 162L91 149Z" fill="#fff"/><path d="M91 149L126 126L101 154L93 162Z" fill="#cfe4f0"/>`;
const robo=(c='')=>`<svg viewBox="20 0 174 204" class="robo ${c}" aria-hidden="true">${roboArt}</svg>`;
const chA=u=>`href="${u}" target="_blank" rel="noopener noreferrer"`;
const plane='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11.500L22 3L18.500 20L12 15.500L8.800 18.800L8 13.500Z" fill="currentColor"/></svg>',bubble='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3H21V17H12L6 22V17H3Z" fill="currentColor"/></svg>';
/* دو دکمهٔ کانال، همیشه کنار هم */
const chBtns=()=>`<span class="chb"><a class="tgb" ${chA(TG)}>${plane}تلگرام</a><a class="tgb bl" ${chA(BALE)}>${bubble}بله</a></span>`;
/* کارت دعوت: پایان مأموریت، ارسال مأموریت، آلبوم و پایگاه ربات */
const TGT={
  win:['مرحلهٔ بعد باز شد!','این گنج را پیدا کردی. حالا به کانال بازی رباتی بیا. از کدام در وارد می‌شوی؟'],
  send:['تا کارآگاه دنبال گنج می‌گردد...','به پایگاه ربات سر بزن: کانال بازی رباتی در تلگرام و بله.'],
  album:['ربات یک نفر کم دارد!','به کانال بازی رباتی در تلگرام یا بله ملحق شو.'],
  base:['به پایگاه ربات خوش آمدی!','کانال بازی رباتی دو در دارد. یکی را انتخاب کن.']};
const tgCard=k=>`<aside class="tgc">${robo()}<div><b>${TGT[k][0]}</b><p>${TGT[k][1]}</p>${chBtns()}</div></aside>`;
/* نوار صفحهٔ شروع */
const tgStrip=()=>`<aside class="tgs">${robo()}<span><b>پایگاه ربات</b><small>کانال بازی رباتی</small></span>${chBtns()}</aside>`;
