import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';

export function Dialog07() {
	const [dialogOpen, setDialogOpen] = useState(false);
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-01-button" variant="outline">
						Term &amp; Conditions
					</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[520px]">
					<DialogHeader className="border-b px-6 pt-6 pb-4 text-left">
						<h2 className="mb-0 text-lg font-semibold">Terms &amp; Conditions</h2>
					</DialogHeader>
					<div className="max-h-[50vh] overflow-y-auto px-6 py-4">
						<div className="[&_strong]:text-foreground space-y-4 [&_strong]:font-semibold">
							<div className="space-y-1">
								<p>
									<strong>Acceptance of Terms</strong>
								</p>
								<p>
									By accessing and using this application, you agree to comply with and be bound by these Terms of
									Service. If you disagree with any part of these terms, please discontinue use immediately.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>User Account Security</strong>
								</p>
								<p>
									You are responsible for safeguarding your account credentials and promptly reporting any unauthorized
									access. All activities under your account remain your responsibility regardless of who performs them.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>Intellectual Property Rights</strong>
								</p>
								<p>
									All content provided through this application is protected by copyright and other intellectual
									property laws. Unauthorized reproduction, distribution, or commercial exploitation of any content is
									strictly prohibited without express written consent.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>Limitation of Liability</strong>
								</p>
								<p>
									This application provides content "as is" without warranties of any kind. The owners shall not be
									liable for any damages arising from your use of or inability to use this service.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>User Conduct Guidelines</strong>
								</p>
								<ul className="list-disc pl-6">
									<li>Do not submit content that is illegal, harmful, or offensive</li>
									<li>Respect the privacy and rights of other users</li>
									<li>Do not attempt to interfere with the proper functioning of the service</li>
									<li>Follow all applicable laws and regulations when using this application</li>
								</ul>
							</div>
							<div className="space-y-1">
								<p>
									<strong>Terms Modification</strong>
								</p>
								<p>
									We reserve the right to modify these terms at any time without notice. Your continued use of the
									application following any changes constitutes acceptance of those modifications.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>Account Termination</strong>
								</p>
								<p>
									We may suspend or terminate your access to the service immediately, without prior notice or liability,
									for any reason including, but not limited to, a breach of these Terms.
								</p>
							</div>
							<div className="space-y-1">
								<p>
									<strong>Governing Law</strong>
								</p>
								<p>
									These terms shall be governed by and construed in accordance with the laws of the jurisdiction in
									which the service is primarily operated, without regard to its conflict of law provisions.
								</p>
							</div>
						</div>
					</div>
					<DialogFooter className="bg-muted/50 border-t p-4">
						<Button size="sm" variant="outline" onClick={() => closeDialog()}>
							Cancel
						</Button>
						<Button size="sm" onClick={() => closeDialog()}>
							I agree
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
