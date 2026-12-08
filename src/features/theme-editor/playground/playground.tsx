import { Button } from '@/components/ui/button';
import { labelClass } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { CodeViewer } from '@/features/theme-editor/playground/components/code-viewer';
import { MaxLengthSelector } from '@/features/theme-editor/playground/components/max-length-selector';
import { ModelSelector } from '@/features/theme-editor/playground/components/model-selector';
import { PresetActions } from '@/features/theme-editor/playground/components/preset-action';
import { PresetSave } from '@/features/theme-editor/playground/components/preset-save';
import { PresetSelector } from '@/features/theme-editor/playground/components/preset-selector';
import { PresetShare } from '@/features/theme-editor/playground/components/preset-share';
import { TemperatureSelector } from '@/features/theme-editor/playground/components/temperature-selector';
import { TopPSelector } from '@/features/theme-editor/playground/components/top-p-selector';
import { cn } from '@/lib/utils';
import { MODELS, TYPES } from '@features/theme-editor/playground/data/models';
import { PRESETS_DATA } from '@features/theme-editor/playground/data/presets';
import { IconBrowserPlus, IconEdit, IconMessageCheck, IconRotate } from '@tabler/icons-react';

const _presets = PRESETS_DATA;
const _models = MODELS;
const _types = TYPES;

export function PlaygroundExample() {
	return (
		<div className="size-full">
			<div className="bg-background flex h-full flex-col overflow-hidden rounded-lg border shadow-md md:shadow-xl">
				<div className="flex flex-col items-start justify-between gap-2 px-8 py-4 sm:flex-row sm:items-center sm:gap-0 md:h-16">
					<h2 className="pl-0.5 text-lg font-semibold">Playground</h2>
					<div className="ml-auto flex w-full gap-2 sm:justify-end">
						<PresetSelector presets={_presets} />
						<PresetSave />
						<div className="hidden gap-2 md:flex">
							<CodeViewer />
							<PresetShare />
						</div>
						<PresetActions />
					</div>
				</div>
				<Separator />
				<Tabs className="grid flex-1 gap-6 p-6 md:grid-cols-[1fr_200px]" defaultValue="complete">
					<div className="col-span-2 h-full md:col-span-1">
						<TabsContent className="mt-0 h-full" value="complete">
							<div className="flex h-full flex-col gap-4">
								<Textarea className="flex-1 p-4" placeholder="Write a tagline for an ice cream shop" />
								<div className="flex items-center gap-2">
									<Button>Submit</Button>
									<Button variant="secondary" size="icon">
										<span className="sr-only">Show history</span>
										<IconRotate className="size-6" />
									</Button>
								</div>
							</div>
						</TabsContent>
						<TabsContent className="mt-0 h-full" value="insert">
							<div className="flex h-full flex-col gap-4">
								<div className="grid flex-1 grid-cols-2 gap-4">
									<Textarea className="flex-1 p-4" placeholder="We're writing to [inset]. Congrats from OpenAI!" />
									<div className="bg-muted rounded-md border" />
								</div>
								<div className="flex items-center gap-2">
									<Button>Submit</Button>
									<Button variant="secondary" size="icon">
										<span className="sr-only">Show history</span>
										<IconRotate className="size-6" />
									</Button>
								</div>
							</div>
						</TabsContent>
						<TabsContent className="mt-0 h-full" value="edit">
							<div className="flex h-full flex-col gap-4">
								<div className="grid flex-1 grid-cols-2 gap-4">
									<div className="flex flex-col gap-4">
										<Textarea className="flex-1 p-4" placeholder="We're writing to [inset]. Congrats from OpenAI!" />
										<div className="flex flex-col gap-2">
											<span className={cn(labelClass)}>Instructions</span>
											<Textarea placeholder="Fix the spelling mistakes" />
										</div>
									</div>
									<div className="bg-muted rounded-md border" />
								</div>
								<div className="flex items-center gap-2">
									<Button>Submit</Button>
									<Button variant="secondary" size="icon">
										<span className="sr-only">Show history</span>
										<IconRotate className="size-6" />
									</Button>
								</div>
							</div>
						</TabsContent>
					</div>
					<div className="hidden flex-col gap-6 sm:flex md:order-2">
						<div className="grid gap-3">
							<span className={cn(labelClass)}>Mode</span>
							<TabsList className="w-full" aria-label="tabs example">
								<TabsTrigger value="complete">
									<IconMessageCheck className="size-4" />
								</TabsTrigger>
								<TabsTrigger value="insert">
									<IconBrowserPlus className="size-4" />
								</TabsTrigger>
								<TabsTrigger value="edit">
									<IconEdit className="size-4" />
								</TabsTrigger>
							</TabsList>
						</div>
						<ModelSelector models={_models} types={_types} />
						<TemperatureSelector />
						<MaxLengthSelector />
						<TopPSelector />
					</div>
				</Tabs>
			</div>
		</div>
	);
}
