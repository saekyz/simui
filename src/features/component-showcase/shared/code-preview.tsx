import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { analytics, type AnalyticsCopyKind } from '@core/services/analytics.service';
import { highlightCode, normalizeLanguage, type CodePreviewLanguage } from '@core/services/shiki-highlighter.service';
import { CheckIcon, ClipboardIcon, FileCode2Icon, TerminalIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export interface CodePreviewProps {
	code?: string | null;
	language?: CodePreviewLanguage | string;
	fileName?: string;
	analyticsComponentId?: string;
	analyticsCopyKind?: AnalyticsCopyKind;
	analyticsRegistryVersion?: string;
	disableCopy?: boolean;
	showLineNumbers?: boolean;
	collapsed?: boolean;
	maxCollapsedLines?: number;
	className?: string;
}

export function CodePreview({
	code = '',
	language = 'tsx',
	fileName = '',
	analyticsComponentId,
	analyticsCopyKind = 'generic_code',
	analyticsRegistryVersion,
	disableCopy = false,
	showLineNumbers = true,
	collapsed = false,
	maxCollapsedLines = 14,
	className,
}: CodePreviewProps) {
	const normalizedCode = code?.trimEnd() ?? '';
	const normalizedLanguage = normalizeLanguage(language);
	const [content, setContent] = useState<string | null>(null);
	const [copied, setCopied] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const renderId = useRef(0);

	const lineCount = (normalizedCode.match(/\n/g) ?? []).length + 1;
	const isCollapsible = collapsed && lineCount > maxCollapsedLines;
	const isCollapsed = isCollapsible && !expanded;
	const LanguageIcon = normalizedLanguage === 'sh' ? TerminalIcon : FileCode2Icon;

	useEffect(() => {
		const currentRenderId = ++renderId.current;
		setExpanded(false);
		setContent(null);
		void highlightCode(normalizedCode, normalizedLanguage).then((html) => {
			if (currentRenderId === renderId.current) setContent(html);
		});
	}, [normalizedCode, normalizedLanguage]);

	const copyToClipboard = () => {
		if (!code) return;
		void navigator.clipboard?.writeText(code);
		setCopied(true);
		setTimeout(() => setCopied(false), 3000);

		if (analyticsComponentId && analyticsCopyKind === 'install_cli') {
			analytics.trackInstallCliCopied(analyticsComponentId, code, analyticsRegistryVersion);
			return;
		}
		if (analyticsComponentId && analyticsCopyKind === 'component_code') {
			analytics.trackComponentCodeCopied(analyticsComponentId, {
				copyKind: analyticsCopyKind,
				fileName: fileName || undefined,
				language: normalizedLanguage,
				registryVersion: analyticsRegistryVersion,
			});
			return;
		}
		analytics.trackEvent('code_copied', { language: normalizedLanguage, file_name: fileName || undefined });
	};

	return (
		<div
			data-slot="code-preview"
			className={cn(
				'sim-code-preview border-border bg-card text-card-foreground flex min-h-0 flex-col overflow-hidden rounded-lg border',
				showLineNumbers && 'sim-code-preview--line-numbers',
				className,
			)}>
			<div className="border-border bg-card sticky top-0 z-10 flex min-h-10 items-center justify-between gap-3 border-b px-3">
				<div className="flex min-w-0 items-center gap-2">
					<div className="text-muted-foreground flex size-5 shrink-0 items-center justify-center">
						<LanguageIcon className="size-4" />
					</div>
					<span className={cn('text-muted-foreground text-xs font-medium', fileName && 'truncate')}>
						{fileName || normalizedLanguage}
					</span>
				</div>
				{!disableCopy && (
					<Button
						variant="ghost"
						aria-label="Copy code"
						className="text-muted-foreground hover:text-foreground focus-visible:ring-ring size-7 shrink-0 p-0 focus-visible:ring-2"
						onClick={copyToClipboard}>
						{copied ? <CheckIcon className="size-3" /> : <ClipboardIcon className="size-3" />}
					</Button>
				)}
			</div>
			<div className="relative h-fit max-h-full min-h-0">
				<div className={cn('spartan-scroll size-full overflow-auto', isCollapsed && 'max-h-80')}>
					{content ? (
						<div className="sim-code-preview__content text-sm" dangerouslySetInnerHTML={{ __html: content }} />
					) : (
						<pre className="text-muted-foreground m-0 p-4 font-mono text-sm">Loading...</pre>
					)}
				</div>
				{isCollapsible && (
					<div
						className={cn(
							'from-card pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t to-transparent p-3',
							isCollapsed && 'pt-10',
						)}>
						<Button
							variant="secondary"
							size="sm"
							className="pointer-events-auto h-8 shadow-sm"
							onClick={() => setExpanded(!expanded)}>
							{expanded ? 'Show less' : 'Show more'}
						</Button>
					</div>
				)}
			</div>
		</div>
	);
}
