import Image, { type StaticImageData } from 'next/image';
import dynamic from 'next/dynamic';
import { TECNOLOGIES_ITEMS } from '@/lib/constants';
import ArgoCDLogo from '@/public/assets/technologies/argocd-logo.png';
import DockerLogo from '@/public/assets/technologies/docker-logo.png';
import GitHubActionsLogo from '@/public/assets/technologies/githubactions-logo.png';
import GoLogo from '@/public/assets/technologies/go-logo.png';
import GrafanaLogo from '@/public/assets/technologies/grafana-logo.png';
import HelmLogo from '@/public/assets/technologies/helm-logo.png';
import InfluxDBLogo from '@/public/assets/technologies/influxdb-logo.png';
import KubernetesLogo from '@/public/assets/technologies/kubernetes-logo.png';
import MongoDBLogo from '@/public/assets/technologies/mongodb-logo.png';
import NextjsLogo from '@/public/assets/technologies/nextjs-logo.png';
import PostgreSQLLogo from '@/public/assets/technologies/postgresql-logo.png';
import PrometheusLogo from '@/public/assets/technologies/prometheus-logo.png';
import PulumiLogo from '@/public/assets/technologies/pulumi-logo.png';
import PythonLogo from '@/public/assets/technologies/python-logo.png';
import RedisLogo from '@/public/assets/technologies/redis-logo.png';
import TailwindLogo from '@/public/assets/technologies/tailwindcss-logo.png';
import TypeScriptLogo from '@/public/assets/technologies/typescript-logo.png';

const InfiniteLogoSlider = dynamic(
  () => import('@/components/ui/infinite-logo-slider')
);

const techImages = {
  'argocd-logo': ArgoCDLogo,
  'docker-logo': DockerLogo,
  'githubactions-logo': GitHubActionsLogo,
  'go-logo': GoLogo,
  'grafana-logo': GrafanaLogo,
  'helm-logo': HelmLogo,
  'influxdb-logo': InfluxDBLogo,
  'kubernetes-logo': KubernetesLogo,
  'mongodb-logo': MongoDBLogo,
  'nextjs-logo': NextjsLogo,
  'postgresql-logo': PostgreSQLLogo,
  'prometheus-logo': PrometheusLogo,
  'pulumi-logo': PulumiLogo,
  'python-logo': PythonLogo,
  'redis-logo': RedisLogo,
  'tailwindcss-logo': TailwindLogo,
  'typescript-logo': TypeScriptLogo
} satisfies Record<(typeof TECNOLOGIES_ITEMS)[number]['icon'], StaticImageData>;

export default function Tecnologies() {
  return (
    <section>
      <div>
        <h1 className='font-raleway desktop:mx-0 desktop:text-4xl mx-5 text-center text-2xl font-bold'>
          Le mie tecnologie preferite
        </h1>
      </div>
      <div className='desktop:my-20 my-14 flex items-center justify-center space-x-32'>
        <InfiniteLogoSlider speed={55}>
          {TECNOLOGIES_ITEMS.map(({ title, icon, link }) => (
            <a
              key={icon}
              href={link}
              target='_blank'
              rel='noreferrer'
              className='desktop:size-24 flex size-20 items-center justify-center rounded-xl p-3 transition-transform duration-300 hover:scale-110 hover:cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2'
            >
              <Image
                src={techImages[icon]}
                alt={title}
                sizes='(min-width: 1280px) 72px, 56px'
                className='size-full object-contain'
              />
            </a>
          ))}
        </InfiniteLogoSlider>
      </div>
    </section>
  );
}
