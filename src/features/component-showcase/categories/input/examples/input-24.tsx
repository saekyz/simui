import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { MicIcon, SearchIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const form = new FormGroup({
	searchField: new FormControl(''),
});

export function Input24() {
	const [isSearching, setIsSearching] = useState(false);
	useEffect(() => {
		form
			.get('searchField')
			?.valueChanges.pipe(debounceTime(300))
			.subscribe(() => {
				setIsSearching(true);
				setTimeout(() => setIsSearching(false), 1500);
			});
	}, []);
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-24">
				Input with inline add-ons
			</Label>
			<InputGroup>
				<InputGroupInput id="input-24" placeholder="Search..." />
				<InputGroupAddon>
					<SearchIcon />
				</InputGroupAddon>
				<InputGroupAddon align="inline-end">
					<InputGroupButton aria-label="Send" title="Send" size="icon-xs" variant="ghost">
						<MicIcon />
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
