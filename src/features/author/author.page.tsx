import { GithubIcon, LinkedinIcon } from '@/components/icons/brand-icons';
import { analytics, type AuthorSocialPlatform } from '@core/services/analytics.service';
import { Footer } from '@core/shell/footer';
import { RiTwitterXFill } from '@remixicon/react';
import { MailIcon } from 'lucide-react';
import { useEffect } from 'react';

export function AuthorPage() {
	function trackSocialLink(platform: AuthorSocialPlatform, destination: string): void {
		analytics.trackAuthorSocialLinkClicked(platform, destination);
	}
	useEffect(() => {
		analytics.trackAuthorProfileViewed();
	}, []);
	return (
		<div className="flex flex-1">
			<div className="flex min-w-0 flex-1 flex-col">
				<main className="author-page-reveal mx-auto w-full max-w-5xl flex-1 px-4 pt-20 pb-8 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28">
					<div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-y-12">
						<header className="border-border border-b pb-10 lg:col-span-2 lg:pb-12">
							<p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
								The person behind SimUI
							</p>
							<h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
								Hi, I’m Phuong Tran.
							</h1>
							<p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-8 sm:text-xl">
								I build thoughtful products across frontend, backend, mobile and add practical AI capabilities where
								they create real value.
							</p>
						</header>
						<section className="lg:col-span-2 lg:row-start-2" aria-labelledby="leadership-heading">
							<h2 className="text-2xl font-semibold tracking-tight" id="leadership-heading">
								Engineering with product ownership
							</h2>
							<div className="text-muted-foreground mt-5 flex max-w-2xl flex-col gap-4 text-base leading-7 sm:text-lg sm:leading-8">
								<p>
									Alongside hands-on engineering, I currently work as a Scrum Master and Squad Lead. That perspective
									helps me connect technical decisions with delivery, shared context, and the conversations that keep a
									team moving well.
								</p>
								<p>
									I take ownership beyond implementation: clarifying the problem, shaping tradeoffs, and staying close
									to outcomes from discovery through delivery. I care about clear collaboration and enough structure for
									good work to happen without unnecessary ceremony.
								</p>
							</div>
						</section>
						<section className="lg:col-span-2 lg:row-start-3" aria-labelledby="capabilities-heading">
							<h2 className="text-sm font-semibold tracking-wide uppercase" id="capabilities-heading">
								What I work across
							</h2>
							<ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
								<li className="border-border bg-card rounded-xl border px-4 py-3">
									<span className="font-medium">Frontend</span>
									<span className="text-muted-foreground mt-1 block text-sm leading-6">
										Angular and React interfaces that are accessible, maintainable, and grounded in product needs.
									</span>
								</li>
								<li className="border-border bg-card rounded-xl border px-4 py-3">
									<span className="font-medium">Mobile</span>
									<span className="text-muted-foreground mt-1 block text-sm leading-6">
										Cross-platform React Native products with a consistent experience from idea to release.
									</span>
								</li>
								<li className="border-border bg-card rounded-xl border px-4 py-3">
									<span className="font-medium">Backend</span>
									<span className="text-muted-foreground mt-1 block text-sm leading-6">
										APIs, services, data flows, and integrations that support the complete product experience.
									</span>
								</li>
								<li className="border-border bg-card rounded-xl border px-4 py-3">
									<span className="font-medium">AI integration &amp; agents</span>
									<span className="text-muted-foreground mt-1 block text-sm leading-6">
										Practical model integrations and agent workflows built on top of solid software engineering.
									</span>
								</li>
							</ul>
						</section>
						<section className="lg:col-start-2 lg:row-start-4" aria-labelledby="collaboration-heading">
							<div className="bg-muted/50 rounded-2xl p-6 sm:p-8">
								<h2 className="text-2xl font-semibold tracking-tight" id="collaboration-heading">
									Let’s make something useful
								</h2>
								<p className="text-muted-foreground mt-4 max-w-xl leading-7 sm:text-lg sm:leading-8">
									I’m open to thoughtful collaboration and suitable new opportunities. If you’re building a product that
									needs frontend craft, backend thinking, practical AI integration, or steady team leadership, I’d be
									glad to hear about it.
								</p>
							</div>
						</section>
						<nav
							className="border-border border-t pt-8 lg:col-start-1 lg:row-start-4 lg:border-t-0 lg:pt-0"
							aria-label="Phuong Tran profiles and contact">
							<h2 className="text-sm font-semibold tracking-wide uppercase">Find me online</h2>
							<ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
								<li>
									<a
										target="_blank"
										className="author-profile-link border-border bg-background hover:bg-muted/50 focus-visible:ring-ring focus-visible:ring-offset-background flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
										href="https://github.com/dongphuong0905"
										rel="noopener noreferrer"
										onClick={() => trackSocialLink('github', 'https://github.com/dongphuong0905')}>
										<GithubIcon className="text-[length:--spacing(5)]" aria-hidden="true" /> GitHub
									</a>
								</li>
								<li>
									<a
										target="_blank"
										className="author-profile-link border-border bg-background hover:bg-muted/50 focus-visible:ring-ring focus-visible:ring-offset-background flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
										href="https://www.linkedin.com/in/dongphuongtran/"
										rel="noopener noreferrer"
										onClick={() => trackSocialLink('linkedin', 'https://www.linkedin.com/in/dongphuongtran/')}>
										<LinkedinIcon className="text-[length:--spacing(5)]" aria-hidden="true" /> LinkedIn
									</a>
								</li>
								<li>
									<a
										target="_blank"
										className="author-profile-link border-border bg-background hover:bg-muted/50 focus-visible:ring-ring focus-visible:ring-offset-background flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
										href="https://x.com/PhuongTranDong"
										rel="noopener noreferrer"
										onClick={() => trackSocialLink('x', 'https://x.com/PhuongTranDong')}>
										<RiTwitterXFill className="text-[length:--spacing(5)]" aria-hidden="true" /> X
									</a>
								</li>
								<li>
									<div className="border-border bg-background flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm font-medium">
										<MailIcon className="text-[length:--spacing(5)]" aria-hidden="true" />
										<span className="min-w-0 break-all">trandongphuongtdp@gmail.com</span>
									</div>
								</li>
							</ul>
						</nav>
					</div>
				</main>
				<Footer />
			</div>
		</div>
	);
}
