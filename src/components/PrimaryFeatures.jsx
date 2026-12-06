import { useEffect, useState, useRef, memo } from 'react';
import useIntersectionObserver from '@react-hook/intersection-observer';

import Image from 'next/image';
import { Tab } from '@headlessui/react';
import clsx from 'clsx';

import { Container } from '@/components/Container';
import gridScreenshot from '@/images/screenshots/v2/grid.png';
import canvasScreenshot from '@/images/screenshots/v2/canvas.png';
import presentScreenshot from '@/images/screenshots/v2/present.png';
import mcpScreenshot from '@/images/screenshots/v2/mcp.png';
import deviceManagerScreenshot from '@/images/screenshots/v2/device-manager.png';
import { BlurBG } from './BlurBG';

const features = [
  {
    title: 'All Devices at once',
    description:
      'See all devices side by side, at a glance. Every click, scroll and navigation in one device is mirrored to all the others in real time.',
    image: gridScreenshot,
  },
  {
    title: 'Canvas Layout',
    description:
      'A free-form workspace for your previews. Drag devices anywhere, pan and zoom around, and each suite remembers its own arrangement.',
    image: canvasScreenshot,
  },
  {
    title: 'Present Mode',
    description:
      'One click hides everything but your previews, perfect for demos, design reviews and screen shares.',
    image: presentScreenshot,
  },
  {
    title: 'Built for AI Agents',
    description:
      'The built-in MCP server lets coding agents like Claude Code, Codex and Cursor switch devices, interact with pages and screenshot every preview to check your layouts.',
    image: mcpScreenshot,
  },
  {
    title: 'Devices & Preview Suites',
    description:
      'Pick from a large collection of device profiles or add your own, then save your favorite combinations as Preview Suites to switch between them quickly.',
    image: deviceManagerScreenshot,
  },
];

export function PrimaryFeatures() {
  let [tabOrientation, setTabOrientation] = useState('horizontal');

  useEffect(() => {
    let lgMediaQuery = window.matchMedia('(min-width: 1024px)');

    function onMediaQueryChange({ matches }) {
      setTabOrientation(matches ? 'vertical' : 'horizontal');
    }

    onMediaQueryChange(lgMediaQuery);
    lgMediaQuery.addEventListener('change', onMediaQueryChange);

    return () => {
      lgMediaQuery.removeEventListener('change', onMediaQueryChange);
    };
  }, []);

  return (
    <section
      id="features"
      aria-label="Features"
      className="relative overflow-hidden pb-28 pt-20 sm:py-32"
    >
      <BlurBG />
      <Container className="relative">
        <div className="max-w-2xl md:mx-auto md:text-center xl:max-w-none">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl md:text-5xl">
            Elevate your web development experience with the comprehensive toolset!
          </h2>
          <p className="mt-6 text-lg tracking-tight text-emerald-100">
            Everything you need to create pixel-perfect, responsive websites with ease.
          </p>
        </div>
        <Tab.Group
          as="div"
          className="mt-16 grid grid-cols-1 items-center gap-y-2 pt-10 sm:gap-y-6 md:mt-20 lg:grid-cols-12 lg:pt-0 padding-adjust"
          vertical={tabOrientation === 'vertical'}
        >
          {({ selectedIndex }) => (
            <>
              <div className="-mx-4 flex overflow-x-auto pb-4 sm:mx-0 sm:overflow-visible sm:pb-0 md:overflow-x-auto md:px-2 lg:col-span-5">
                <Tab.List className="relative z-10 flex gap-x-4 whitespace-nowrap px-4 sm:mx-auto sm:px-0 lg:mx-0 lg:block lg:gap-x-0 lg:gap-y-1 lg:whitespace-normal whitespace-adjust ">
                  {features.map((feature, featureIndex) => (
                    <div
                      key={feature.title}
                      className={clsx(
                        'group relative rounded-full px-4 py-1 lg:rounded-l-xl lg:rounded-r-none lg:p-6',
                        selectedIndex === featureIndex
                          ? 'bg-white lg:bg-white/10 lg:ring-1 lg:ring-inset lg:ring-white/10'
                          : 'hover:bg-white/10 lg:hover:bg-white/5'
                      )}
                    >
                      <h3>
                        <Tab
                          className={clsx(
                            'font-display text-lg [&:not(:focus-visible)]:focus:outline-none font-adjust',
                            selectedIndex === featureIndex
                              ? 'text-emerald-600 lg:text-white'
                              : 'text-emerald-300 hover:text-white lg:text-white'
                          )}
                        >
                          <span className="absolute inset-0 rounded-full lg:rounded-l-xl lg:rounded-r-none" />
                          {feature.title}
                        </Tab>
                      </h3>
                      <p
                        className={clsx(
                          'mt-2 hidden text-sm lg:block',
                          selectedIndex === featureIndex
                            ? 'text-white'
                            : 'text-emerald-100 group-hover:text-white'
                        )}
                      >
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </Tab.List>
              </div>
              <Tab.Panels className="lg:col-span-7">
                {features.map(feature => (
                  <Tab.Panel key={feature.title} unmount={false}>
                    <div className="relative sm:px-6 lg:hidden">
                      <div className="absolute -inset-x-4 bottom-[-4.25rem] top-[-6.5rem] bg-white/10 ring-1 ring-inset ring-white/10 sm:inset-x-0 sm:rounded-t-xl" />
                      <p className="relative mx-auto max-w-2xl text-base text-white sm:text-center">
                        {feature.description}
                      </p>
                    </div>
                    <FeatureMedia feature={feature} />
                  </Tab.Panel>
                ))}
              </Tab.Panels>
            </>
          )}
        </Tab.Group>
      </Container>
    </section>
  );
}

const FeatureMedia = memo(function FeatureMedia({ feature }) {
  const containerRef = useRef();
  const lockRef = useRef(false);
  const [isLoading, setIsLoading] = useState(true);
  const { isIntersecting } = useIntersectionObserver(containerRef);
  if (isIntersecting) {
    lockRef.current = true;
  }

  useEffect(() => {
    if (lockRef.current) {
      setIsLoading(false);
    }
  }, [isIntersecting]);

  const handleVideoLoading = () => {
    setIsLoading(false);
  };

  return (
    <div
      className="3xl:w-[67.8125rem] mt-10 w-[45rem] overflow-hidden rounded-xl bg-slate-50 shadow-xl shadow-emerald-900/20 sm:w-auto lg:mt-0 lg:w-[63.8125rem]"
      ref={containerRef}
    >
      {lockRef.current &&
        (isLoading ? (
          <div className="video-skeleton h-[45rem]">
            <div className="loadingContent flex h-full flex-col items-center justify-center">
              <div className="loadingSpinner">
                <svg
                  className="h-16 w-16 animate-spin text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V2.83a1 1 0 012 0V4a8 8 0 018 8h2.83a1 1 0 010 2H20a8 8 0 01-8 8v2.83a1 1 0 01-2 0V20a8 8 0 01-8-8H4a1 1 0 010-2H2.83a1 1 0 010-2H4z"
                  />
                </svg>
              </div>
              <div className="loadingMessage my-2 w-1/2 rounded-lg p-5 text-center">
                <p className="animate-pulse text-3xl font-bold uppercase text-emerald-500">
                  Loading
                </p>
              </div>
            </div>
          </div> // Skeleton loader
        ) : feature.video ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={handleVideoLoading}
            name="media"
            sizes="(min-width: 1024px) 67.8125rem, (min-width: 640px) 100vw, 45rem"
          >
            <source src={feature.video} type="video/mp4" /> // Assuming MP4 type
          </video>
        ) : (
          <Image
            className="w-full"
            src={feature.image}
            alt={feature.title}
            priority
            sizes="(min-width: 1024px) 67.8125rem, (min-width: 640px) 100vw, 45rem"
          />
        ))}
    </div>
  );
});
