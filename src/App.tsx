import "./App.css";

const imgStickersRagebiteFinals071 =
  "https://www.figma.com/api/mcp/asset/fd161828-ff5d-4055-bbbd-cd45af4bcf71";

const imgLeft =
  "https://www.figma.com/api/mcp/asset/84cea4d6-e448-4998-82ff-92b8c4b9de88";
const imgRight =
  "https://www.figma.com/api/mcp/asset/b698b9df-e7c7-4488-84ec-800fa9a54f49";
const imgVector105 =
  "https://www.figma.com/api/mcp/asset/4b5da15f-2b79-47ba-ab0f-db5251ced2b6";
const imgVector =
  "https://www.figma.com/api/mcp/asset/85df1a74-51ce-44f1-b5f7-e26c21c7052a";
const imgGroup1000004228 =
  "https://www.figma.com/api/mcp/asset/e606fca8-6b02-4f65-98e1-8fd773a78edc";

const imgCtaLeft1728 =
  "https://www.figma.com/api/mcp/asset/49836e62-5fc2-4241-90de-8aaae494408a";
const imgCtaRight1728 =
  "https://www.figma.com/api/mcp/asset/4f97f900-1342-4430-b23e-46de34e94886";

const PRODUCT_COLUMN_1 = [
  "Digital Asset & Skins",
  "Tournament & League Platforms",
  "Gaming Marketplaces",
  "Community & Fan Platforms",
  "Coaching Platforms",
  "Gamified SaaS Platforms",
];

const PRODUCT_COLUMN_2 = [
  "iGaming Platforms",
  "Trading & Fintech Platforms",
  "Marketplaces",
  "Betting & Analytics Tools",
  "Educational Platforms",
  "Web3 & Crypto Platforms",
];

const PRODUCT_XL_COL_1 = PRODUCT_COLUMN_1.slice(0, 4);
const PRODUCT_XL_COL_2 = PRODUCT_COLUMN_2.slice(0, 4);
const PRODUCT_XL_COL_3 = [
  "Coaching Platforms",
  "Gamified SaaS Platforms",
  "Educational Platforms",
  "Web3 & Crypto Platforms",
];

function App() {
  return (
    <section
      className="bg-[#0e0e0e] flex flex-col items-center py-16 lg:py-[100px] min-h-screen w-full"
      aria-label="Specialization"
    >
      <div className="flex flex-col gap-12 lg:gap-[80px] items-start w-full max-w-[1400px] px-6 lg:px-[30px]">
        {/* Top: title + right block */}
        <div className="flex flex-wrap items-end justify-between gap-8 w-full">
          <div className="flex flex-col gap-[30px] max-w-[796px]">
            <div className="flex flex-col gap-[30px]">
              <div className="flex font-label gap-[11px] items-center leading-none text-[#454f5c] text-base tracking-[2.24px]">
                <span>//</span>
                <span>FEATURED WORK</span>
              </div>
              <div className="flex flex-col gap-6 text-[#e4fafb] uppercase">
                <div className="flex flex-wrap gap-[30px] items-start leading-tight font-display">
                  <span className="text-[47px] sm:text-[60px] lg:text-[47px] xl:text-[100px] tracking-[0.47px]">
                    //
                  </span>
                  <span className="text-5xl sm:text-7xl lg:text-[80px] xl:text-[100px]">
                    TYPE OF PRODUCTS
                  </span>
                </div>
                <div className="flex flex-wrap gap-5 items-start">
                  <span className="font-display leading-tight text-5xl sm:text-7xl lg:text-[80px] xl:text-[100px]">
                    WE BUILT BEFORE
                  </span>
                  <span className="font-hand leading-snug text-[22px] lg:text-[18px] tracking-[0.22px] lg:tracking-[0.18px] lg:w-[93px] text-[#e4fafb]">
                    or anything in between
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start  w-full sm:w-[307px] shrink-0 relative">
            {/* Row 1: 63 (left) + logo (right), same baseline */}
            <div className="flex flex-row  items-center">
              <p className="font-display leading-tight text-[#61ffff] text-[120px] sm:text-[162px] lg:text-[120px] xl:text-[162px] uppercase shrink-0">
                63
              </p>
              <div className="h-[81px] w-[160px] lg:h-[81px] lg:w-[160px] relative overflow-hidden shrink-0">
                <img
                  alt="POWERED BY RAGEBITE"
                  className="absolute h-[245%] left-[-10%] max-w-none top-[-66%] w-[120%] object-cover"
                  src={imgStickersRagebiteFinals071}
                />
              </div>
            </div>
            {/* Row 2: PRODUCTS BUILT under 63 */}
            <p className="font-display leading-tight text-[#e4fafb] text-[50px] lg:text-[42px] uppercase">
              products built
            </p>
          </div>
        </div>

        {/* CTA + Product list: at 1728px = button top-left, three columns below aligned with button */}
        <div className="w-full flex flex-col gap-12 lg:gap-[80px] min-[1728px]:flex-col min-[1728px]:items-start min-[1728px]:gap-12">
          {/* CTA button - full width at 1024; below 1728px */}
          <div className="flex min-[1728px]:hidden items-center w-full max-w-[500px] lg:max-w-none">
            <div className="h-[46px] w-4 shrink-0 flex items-center justify-center">
              <img
                alt=""
                className="block w-full h-full object-contain"
                src={imgLeft}
              />
            </div>
            <div className="bg-[#99ff00] flex flex-1 h-[46px] items-center justify-center px-[30px] min-h-0 min-w-0">
              <span className="font-label font-bold leading-none text-black text-sm text-center tracking-[1.96px]">
                GET IN TOUCH
              </span>
            </div>
            <div className="flex items-center justify-center shrink-0 scale-x-[-1] scale-y-[-1]">
              <div className="h-[46px] w-4">
                <img
                  alt=""
                  className="block w-full h-full object-contain"
                  src={imgRight}
                />
              </div>
            </div>
          </div>
          {/* CTA button at 1728px – Figma design (node 1769:10765): hexagonal caps + dark border */}
          <div className="hidden min-[1728px]:flex items-center w-fit border border-black overflow-hidden">
            <div className="h-[46px] w-4 shrink-0 flex items-center justify-center">
              <img
                alt=""
                className="block w-full h-full object-contain"
                src={imgCtaLeft1728}
              />
            </div>
            <div className="bg-[#99ff00] flex flex-initial h-[46px] items-center justify-center px-[30px] min-h-0 min-w-0">
              <span className="font-label font-bold leading-none text-black text-sm text-center tracking-[1.96px]">
                GET IN TOUCH
              </span>
            </div>
            <div className="flex items-center justify-center shrink-0 scale-x-[-1] scale-y-[-1]">
              <div className="h-[46px] w-4">
                <img
                  alt=""
                  className="block w-full h-full object-contain"
                  src={imgCtaRight1728}
                />
              </div>
            </div>
          </div>

          {/* Product list: 2 columns at lg, 3 columns at xl; at 1728px three columns full width, evenly spaced */}
          <div className="flex flex-wrap justify-between gap-12 w-full items-start min-[1728px]:flex-row min-[1728px]:justify-between min-[1728px]:w-full">
            {/* lg (1024): 2 columns, 6 items each */}
            <div className="flex flex-col gap-7 min-w-[280px] flex-1 lg:max-w-[393px] xl:hidden">
              {PRODUCT_COLUMN_1.map((label) => (
                <div key={label} className="flex gap-11 items-center">
                  <p className="font-body font-semibold leading-tight text-[#e4fafb] text-[22px]">
                    {label}
                  </p>
                  <div className="w-[13px] h-[13px] shrink-0">
                    <img
                      alt=""
                      className="block w-full h-full"
                      src={imgVector105}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-7 min-w-[280px] flex-1 lg:max-w-[341px] xl:hidden">
              {PRODUCT_COLUMN_2.map((label) => (
                <div key={label} className="flex gap-11 items-center">
                  <p className="font-body font-semibold leading-tight text-[#e4fafb] text-[22px]">
                    {label}
                  </p>
                  <div className="w-[13px] h-[13px] shrink-0">
                    <img
                      alt=""
                      className="block w-full h-full"
                      src={imgVector105}
                    />
                  </div>
                </div>
              ))}
            </div>
            {/* xl: 3 columns, 4 items each */}
            <div className="hidden xl:flex flex-col gap-7 min-w-[280px] flex-1">
              {PRODUCT_XL_COL_1.map((label) => (
                <div key={label} className="flex gap-11 items-center">
                  <p className="font-body font-semibold leading-tight text-[#e4fafb] text-[22px]">
                    {label}
                  </p>
                  <div className="w-[13px] h-[13px] shrink-0">
                    <img
                      alt=""
                      className="block w-full h-full"
                      src={imgVector105}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden xl:flex flex-col gap-7 min-w-[280px] flex-1">
              {PRODUCT_XL_COL_2.map((label) => (
                <div key={label} className="flex gap-11 items-center">
                  <p className="font-body font-semibold leading-tight text-[#e4fafb] text-[22px]">
                    {label}
                  </p>
                  <div className="w-[13px] h-[13px] shrink-0">
                    <img
                      alt=""
                      className="block w-full h-full"
                      src={imgVector105}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden xl:flex flex-col gap-7 min-w-[280px] flex-1">
              {PRODUCT_XL_COL_3.map((label) => (
                <div key={label} className="flex gap-11 items-center">
                  <p className="font-body font-semibold leading-tight text-[#e4fafb] text-[22px]">
                    {label}
                  </p>
                  <div className="w-[13px] h-[13px] shrink-0">
                    <img
                      alt=""
                      className="block w-full h-full"
                      src={imgVector105}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gaming DNA - 1024: smaller pill, 80px heading, no left icon on paragraph */}
        <div className="border-t-2 border-[#1c1f23] flex flex-wrap items-center justify-between gap-12 lg:gap-[50px] pt-[60px] w-full">
          <div className="h-[400px] sm:h-[450px] lg:h-[543px] lg:w-[404px] xl:h-[712px] xl:max-w-[530px] w-full relative shrink-0 overflow-hidden flex items-center justify-center">
            <video
              src="/src/assets/video/PILL_v1.webm"
              className="absolute inset-0 w-full h-full object-contain"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Gaming DNA"
            />
          </div>
          <div className="flex flex-col gap-[30px] max-w-[600px] flex-1 min-w-0">
            <div className="flex flex-col gap-[30px] text-[#e4fafb]">
              <div className="flex font-label font-bold gap-[11px] items-center leading-none text-base tracking-[2.24px]">
                <span>//</span>
                <span>GAMING DNA</span>
              </div>
              <h2 className="font-display leading-tight text-4xl sm:text-5xl lg:text-[54px] xl:text-[72px] max-w-[667px] md:font-pixel md:text-[#E0FFFF]">
                <span className="block whitespace-nowrap">We build with</span>
                <span className="block whitespace-nowrap">
                  a gaming mindset
                </span>
              </h2>
            </div>
            <div className="flex gap-5 items-start w-full">
              <div className="hidden xl:flex w-11 h-[43px] shrink-0 items-center justify-center">
                <img
                  alt=""
                  className="block w-full h-full object-contain"
                  src={imgVector}
                />
              </div>
              <p className="font-body font-semibold leading-normal text-[#e4fafb] text-lg max-w-[591px] flex-1 min-w-0 lg:min-h-[121px]">
                We grew up building esports and gaming platforms where
                engagement is non-negotiable. That mindset still drives how we
                design and build products today.
              </p>
            </div>
            <div className="pl-0 xl:pl-[67px]">
              <a
                href="#"
                className="inline-flex gap-2.5 items-center font-label font-bold leading-none text-[#9f0] text-sm tracking-[1.96px] hover:opacity-90 transition-opacity visited:text-[#9f0] visited:no-underline"
              >
                LEARN MORE ABOUT OUR HISTORY
                <span className="w-[11px] h-[11px] inline-block rotate-45">
                  <img
                    alt=""
                    className="block w-full h-full"
                    src={imgGroup1000004228}
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
