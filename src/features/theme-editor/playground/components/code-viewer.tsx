import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';

export function CodeViewer() {
	return (
		<>
			<Dialog>
				<DialogTrigger asChild>
					<Button id="save-presets" variant="secondary">
						View code
					</Button>
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Save preset</DialogTitle>
						<DialogDescription>
							This will save the current playground state as a preset which you can access later or share with others.
						</DialogDescription>
					</DialogHeader>
					<div className="grid gap-4">
						<div className="h-fit rounded-md bg-black p-6">
							<code className="grid gap-1 text-sm text-white [&_span]:h-4">
								<span>
									<span className="text-sky-300">import</span> os
								</span>
								<span>
									<span className="text-sky-300">import</span> openai
								</span>
								<span />
								<span>
									openai.api_key{'\u00a0=\u00a0'}os.getenv( <span className="text-green-300">"OPENAI_API_KEY"</span> )
								</span>
								<span />
								<span>response{'\u00a0=\u00a0'}openai.Completion.create(</span>
								<span>
									model= <span className="text-green-300">"davinci"</span> ,
								</span>
								<span>
									prompt= <span className="text-amber-300">""</span> ,
								</span>
								<span>
									temperature= <span className="text-amber-300">0.9</span> ,
								</span>
								<span>
									max_tokens= <span className="text-amber-300">5</span> ,
								</span>
								<span>
									top_p= <span className="text-amber-300">1</span> ,
								</span>
								<span>
									frequency_penalty= <span className="text-amber-300">0</span> ,
								</span>
								<span>
									presence_penalty= <span className="text-green-300">0</span> ,
								</span>
								<span>)</span>
							</code>
						</div>
						<div>
							<p className="text-muted-foreground text-sm">
								Your API Key can be found here. You should use environment variables or a secret management tool to
								expose your key to your applications.
							</p>
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
