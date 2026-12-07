import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { CheckIcon, DotIcon, EllipsisIcon, RefreshCwIcon, SquircleIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Task {
	id: string;
	name: string;
	state: 'Booting' | 'Running';
	status: 'running' | 'idle' | 'completed';
	time?: number;
}

const INITIAL_TASKS: Task[] = [
	{ id: 'task-01', name: 'Allocate microVM', status: 'idle', state: 'Booting' },
	{ id: 'task-02', name: 'Restore snapshot', status: 'idle', state: 'Booting' },
	{ id: 'task-03', name: 'Mount ephemeral FS', status: 'idle', state: 'Booting' },
	{ id: 'task-04', name: 'Boot runtime - Node 26', status: 'idle', state: 'Booting' },
	{ id: 'task-05', name: 'Execute main.js', status: 'idle', state: 'Running' },
	{ id: 'task-06', name: 'Reclaim sandbox', status: 'idle', state: 'Booting' },
];

export function Card14() {
	const [taskItems, setTaskItems] = useState<Task[]>(INITIAL_TASKS.map((t) => ({ ...t })));
	const [elapsedMs, setElapsedMs] = useState(0);
	const [pipelineCompleted, setPipelineCompleted] = useState(false);
	const timerInterval: ReturnType<typeof setInterval> = undefined;
	const [timerInterval, setTimerInterval] = useState<ReturnType<typeof setInterval>>(undefined);
	const [startTime, setStartTime] = useState(0);
	const currentRunningTask = taskItems.find((t) => t.status === 'running');
	const currentState = currentRunningTask?.state ?? 'Booting';
	const progress = (() => {
		const items = taskItems;
		const completed = items.filter((t) => t.status === 'completed').length;
		const hasRunning = items.some((t) => t.status === 'running');
		return Math.round(((completed + (hasRunning ? 0.5 : 0)) / items.length) * 100);
	})();
	const elapsedDisplay = (() => {
		const ms = elapsedMs;
		return (ms / 1000).toFixed(2) + 's';
	})();
	const footerLabel = (() => {
		if (pipelineCompleted) return 'Completed';
		const state = currentState;
		return state === 'Running' ? 'Executing...' : 'Provisioning...';
	})();
	async function startPipeline(): Promise<void> {
		clearTimer();
		setTaskItems(INITIAL_TASKS.map((t) => ({ ...t })));
		setElapsedMs(0);
		setPipelineCompleted(false);
		setStartTime(Date.now());
		setTimerInterval(setInterval(() => setElapsedMs(Date.now() - startTime), 100));
		const items = taskItems;
		for (let i = 0; i < items.length; i++) {
			setTaskItems((list) => list.map((t, idx) => (idx === i ? { ...t, status: 'running' } : t)));
			const duration = 400 + Math.random() * 2000;
			await sleep(duration);
			setTaskItems((list) =>
				list.map((t, idx) => (idx === i ? { ...t, status: 'completed', time: Math.round(duration) } : t)),
			);
		}
		clearTimer();
		setPipelineCompleted(true);
	}
	function clearTimer(): void {
		if (timerInterval) {
			clearInterval(timerInterval);
			setTimerInterval(undefined);
		}
	}
	function sleep(ms: number): Promise<void> {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => startPipeline());

		return () => {
			clearTimer();
		};
	}, []);
	return (
		<div className="w-full">
			<section className="bg-muted mx-auto flex w-full max-w-120 flex-col gap-4 rounded-4xl p-1.5 py-0 shadow-none">
				<CardHeader className="flex flex-col gap-3 px-6 pt-4">
					<div className="flex w-full items-center justify-between gap-4">
						<div className="flex items-center gap-2">
							<CardTitle>Sandbox</CardTitle>
							<Badge variant="outline">node26</Badge>
						</div>
						<div className="flex items-center gap-1">
							{pipelineCompleted ? (
								<>
									<span className="text-xs font-semibold text-emerald-700">Done</span>
									<div className="size-4 rounded-full border-4 border-emerald-200 bg-emerald-700 dark:border-emerald-900" />
								</>
							) : (
								<>
									<span className="text-xs font-semibold text-emerald-700">{currentState}</span>
									<div className="size-4 animate-pulse rounded-full border-4 border-emerald-200 bg-emerald-700 dark:border-emerald-900" />
								</>
							)}
						</div>
					</div>
					<Progress
						className="h-1 w-full"
						value={progress}
						indicatorClassName="rounded-full transition-all duration-500"
					/>
				</CardHeader>
				<Card className="ring-background! w-full rounded-3xl py-4">
					<CardContent className="flex flex-col items-center gap-1 px-4">
						{taskItems.map((task, index) => (
							<div
								key={task.id}
								className={cn(
									'flex w-full items-center justify-between rounded-lg p-2 transition-colors duration-300',
									{ 'bg-muted/80': task.status === 'running' },
								)}>
								<div className="flex w-full items-center gap-2">
									<div className="flex w-8 items-center justify-center">
										{task.status === 'running' ? (
											<Spinner className="animate-in zoom-in-50 fade-in duration-300" />
										) : task.status === 'idle' ? (
											<SquircleIcon className="animate-in zoom-in-50 fade-in text-muted-foreground/40 size-4 duration-300" />
										) : task.status === 'completed' ? (
											<div className="animate-in zoom-in-50 fade-in bg-primary flex size-5 items-center justify-center rounded-full duration-300">
												<CheckIcon className="text-primary-foreground size-3" />
											</div>
										) : null}
									</div>
									<span
										className={cn('text-sm font-medium transition-colors duration-300', {
											'text-muted-foreground/50': task.status === 'idle',
											'text-accent-foreground': task.status !== 'idle',
										})}>
										{task.name}
									</span>
								</div>
								<span className="text-muted-foreground/80 flex items-center justify-end text-sm">
									{task.time ? (
										<span className="animate-in fade-in slide-in-from-right-2 duration-300">{task.time}ms</span>
									) : task.status === 'idle' ? (
										<DotIcon className="animate-in fade-in zoom-in-50 text-muted-foreground/40 size-6 duration-300" />
									) : (
										<EllipsisIcon className="animate-in fade-in zoom-in-50 text-muted-foreground/40 size-6 duration-300" />
									)}
								</span>
							</div>
						))}
					</CardContent>
				</Card>
				<CardFooter className="bg-muted flex-col px-6 pb-4">
					<div className="flex w-full items-center justify-between">
						<span
							className={cn(
								'font-mono text-sm transition-colors duration-500',
								pipelineCompleted ? 'text-primary font-medium' : 'text-muted-foreground',
							)}>
							{elapsedDisplay}
						</span>
						<div className="flex items-center gap-2">
							<span className="text-muted-foreground text-sm">{footerLabel}</span>
							{pipelineCompleted ? (
								<Button className="rounded-full" variant="default" size="sm" onClick={() => startPipeline()}>
									<RefreshCwIcon className="size-3" /> Re-run
								</Button>
							) : null}
						</div>
					</div>
				</CardFooter>
			</section>
		</div>
	);
}
