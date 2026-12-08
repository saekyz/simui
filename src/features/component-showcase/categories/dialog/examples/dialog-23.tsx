import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ButtonGroup, ButtonGroupText } from '@/components/ui/button-group';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input, inputClass } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CheckIcon, ImagePlusIcon, Link2Icon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

const maxLength = 180;

export function Dialog23() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const form = useForm({
		defaultValues: {
			firstName: 'Alan',
			lastName: 'Cooper',
			userName: 'alan-cooper-dev-12',
			website: 'www.simui.dev',
			biography:
				'Hi, I am Alan Cooper. I am a software engineer and designer. I love to create beautiful and functional user interfaces.',
		},
	});
	const firstNameField = form.register('firstName');
	const lastNameField = form.register('lastName');
	const userNameField = form.register('userName');
	const biographyField = form.register('biography');
	const lengthCount = form.watch('biography').length;
	const isValidUserName = form.watch('userName').length > 17;
	const leftCharacters = maxLength - lengthCount;
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button id="dialog-23-button" variant="outline">
						Edit profile (2)
					</Button>
				</DialogTrigger>
				<DialogContent className="max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] overflow-y-auto p-0 sm:max-w-[500px]">
					<DialogHeader className="contents space-y-0 text-left">
						<h2 className="mb-0 px-6 py-4 text-lg font-semibold">Edit profile</h2>
						<div className="overflow-y-auto border-t">
							<DialogDescription className="sr-only">
								Make changes to your profile here. You can change your photo and set a username.
							</DialogDescription>
							<ProfileBackground />
							<ProfileAvatar />
							<div className="flex flex-col gap-4 px-6 pt-4 pb-6">
								<div className="flex w-full flex-row gap-2">
									<Label className="flex flex-1 flex-col items-start gap-1" htmlFor="firstName">
										First name{' '}
										<Input
											className="w-full text-sm"
											id="firstName"
											type="text"
											{...firstNameField}
											aria-invalid={!!form.formState.errors.firstName || undefined}
											placeholder="First name"
										/>
									</Label>
									<Label className="flex flex-1 flex-col items-start gap-1" htmlFor="lastName">
										Last name{' '}
										<Input
											className="w-full text-sm"
											id="lastName"
											type="text"
											{...lastNameField}
											aria-invalid={!!form.formState.errors.lastName || undefined}
											placeholder="Last name"
										/>
									</Label>
								</div>
								<div className="w-full text-sm">
									<div className="relative">
										<Label className="flex flex-col items-start gap-1" htmlFor="userName">
											Username{' '}
											<Input
												className="peer h-9 w-full pe-9 text-sm"
												id="userName"
												{...userNameField}
												aria-invalid={!!form.formState.errors.userName || undefined}
												type="text"
												placeholder="Your user name"
											/>
											<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 end-0 flex items-end justify-center pe-3 pb-2.5 peer-disabled:opacity-50">
												{isValidUserName ? (
													<CheckIcon className="size-4 text-emerald-500" />
												) : (
													<XIcon className="size-4 text-red-500" />
												)}
											</div>
										</Label>
									</div>
								</div>
								<Label className="flex flex-col items-start gap-1" htmlFor="website">
									Website{' '}
									<ButtonGroup className="w-full">
										<ButtonGroupText>
											<Label htmlFor="website">https://</Label>
										</ButtonGroupText>
										<InputGroup>
											<InputGroupInput
												id="website"
												{...userNameField}
												aria-invalid={!!form.formState.errors.userName || undefined}
											/>
											<InputGroupAddon align="inline-end">
												<Link2Icon />
											</InputGroupAddon>
										</InputGroup>
									</ButtonGroup>
								</Label>
								<Label className="flex flex-col items-start gap-1" htmlFor="biography">
									Biography{' '}
									<textarea
										className={cn(inputClass, 'min-h-20 w-full')}
										id="biography"
										{...biographyField}
										aria-invalid={!!form.formState.errors.biography || undefined}
										placeholder="Tell us about yourself"
										maxLength={maxLength}
									/>
									<div className="flex w-full flex-col items-end">
										<p className="text-muted-foreground mt-1 text-right text-xs font-normal">
											{leftCharacters} characters left.
										</p>
									</div>
								</Label>
							</div>
						</div>
						<DialogFooter className="bg-muted/50 gap-3 border-t px-6 py-4 sm:space-x-0">
							<Button variant="outline" onClick={() => closeDialog()}>
								Cancel
							</Button>
							<Button onClick={() => closeDialog()}>Save changes</Button>
						</DialogFooter>
					</DialogHeader>
				</DialogContent>
			</Dialog>
		</div>
	);
}

function ProfileAvatar() {
	const [avatarUrl, setAvatarUrl] = useState<string>('/assets/avatars/mathilde-lewis.png');
	const fileInputRef = useRef<HTMLInputElement>(null);
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			const file = input.files[0];
			const url = URL.createObjectURL(file);
			setAvatarUrl(url);
		}
	}
	return (
		<div className="group relative -mt-10 ml-6 w-fit">
			<Avatar className="border-background peer size-20 border-4">
				<AvatarImage alt="Mathilde Lewis" src={avatarUrl} />
				<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
			</Avatar>
			<Button
				className="focus-visible:border-ring focus-visible:ring-ring/50 ease absolute top-6 left-6 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-[color,box-shadow] duration-150 outline-none group-hover:opacity-100 hover:bg-black/80 focus-visible:ring-[3px] motion-reduce:transition-none"
				size="icon"
				onClick={() => fileInputRef.current?.click()}>
				<ImagePlusIcon className="size-4" />
			</Button>
			<input
				className="hidden"
				type="file"
				accept="image/*"
				onChange={(event) => onFileSelected(event)}
				ref={fileInputRef}
			/>
		</div>
	);
}

function ProfileBackground() {
	const [backgroundUrl, setBackgroundUrl] = useState<string | null>('/assets/backgrounds/bg-01.jpg');
	const fileInputRef = useRef<HTMLInputElement>(null);
	function removeBackground(): void {
		setBackgroundUrl(null);
	}
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			const file = input.files[0];
			const url = URL.createObjectURL(file);
			setBackgroundUrl(url);
		}
	}
	return (
		<div className="group h-32">
			<div className="bg-muted relative flex size-full items-center justify-center overflow-hidden">
				{backgroundUrl ? (
					<img className="h-full w-full object-cover object-center" alt="Background image" src={backgroundUrl} />
				) : null}
				<div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
					<Button
						className="focus-visible:border-ring focus-visible:ring-ring/50 ease z-5 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] duration-150 outline-none hover:bg-black/80 focus-visible:ring-[3px] motion-reduce:transition-none"
						size="icon"
						onClick={() => fileInputRef.current?.click()}>
						<ImagePlusIcon className="size-4" />
					</Button>
					<Button
						className="focus-visible:border-ring focus-visible:ring-ring/50 ease z-5 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] duration-150 outline-none hover:bg-black/80 focus-visible:ring-[3px] motion-reduce:transition-none"
						size="icon"
						onClick={() => removeBackground()}>
						<XIcon className="size-4" />
					</Button>
				</div>
				<input
					className="hidden"
					type="file"
					accept="image/*"
					onChange={(event) => onFileSelected(event)}
					ref={fileInputRef}
				/>
			</div>
		</div>
	);
}
