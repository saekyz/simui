import type { ComponentInfo } from '@shared/types';
import type { ComponentType } from 'react';
import { AccordionThumbnail } from './categories/accordion/accordion.thumbnail';
import { AlertThumbnail } from './categories/alert/alert.thumbnail';
import { AttachmentThumbnail } from './categories/attachment/attachment.thumbnail';
import { AvatarThumbnail } from './categories/avatar/avatar.thumbnail';
import { BadgeThumbnail } from './categories/badge/badge.thumbnail';
import { BannerThumbnail } from './categories/banner/banner.thumbnail';
import { BreadcrumbThumbnail } from './categories/breadcrumb/breadcrumb.thumbnail';
import { ButtonThumbnail } from './categories/button/button.thumbnail';
import { CalendarThumbnail } from './categories/calendar/calendar.thumbnail';
import { CardThumbnail } from './categories/card/card.thumbnail';
import { CheckboxThumbnail } from './categories/checkbox/checkbox.thumbnail';
import { ColorPickerThumbnail } from './categories/color-picker/color-picker.thumbnail';
import { DialogThumbnail } from './categories/dialog/dialog.thumbnail';
import { DropdownThumbnail } from './categories/dropdown/dropdown.thumbnail';
import { EmptyStateThumbnail } from './categories/empty-state/empty-state.thumbnail';
import { EventCalendarThumbnail } from './categories/event-calendar/event-calendar.thumbnail';
import { FileUploadThumbnail } from './categories/file-upload/file-upload.thumbnail';
import { ImageCropperThumbnail } from './categories/image-cropper/image-cropper.thumbnail';
import { InputThumbnail } from './categories/input/input.thumbnail';
import { NotificationThumbnail } from './categories/notification/notification.thumbnail';
import { PaginationThumbnail } from './categories/pagination/pagination.thumbnail';
import { PopoverThumbnail } from './categories/popover/popover.thumbnail';
import { RadioThumbnail } from './categories/radio/radio.thumbnail';
import { SelectThumbnail } from './categories/select/select.thumbnail';
import { SidebarThumbnail } from './categories/sidebar/sidebar.thumbnail';
import { SliderThumbnail } from './categories/slider/slider.thumbnail';
import { SwitchThumbnail } from './categories/switch/switch.thumbnail';
import { TabsThumbnail } from './categories/tabs/tabs.thumbnail';
import { componentCatalog } from './category-catalog';

const thumbnails: Record<string, ComponentType> = {
	'components/empty-state': EmptyStateThumbnail,
	'components/attachment': AttachmentThumbnail,
	'components/sidebar': SidebarThumbnail,
	'components/color-picker': ColorPickerThumbnail,
	'components/accordion': AccordionThumbnail,
	'components/alert': AlertThumbnail,
	'components/avatar': AvatarThumbnail,
	'components/badge': BadgeThumbnail,
	'components/banner': BannerThumbnail,
	'components/breadcrumb': BreadcrumbThumbnail,
	'components/button': ButtonThumbnail,
	'components/calendar': CalendarThumbnail,
	'components/card': CardThumbnail,
	'components/checkbox': CheckboxThumbnail,
	'components/dialog': DialogThumbnail,
	'components/dropdown': DropdownThumbnail,
	'components/event-calendar': EventCalendarThumbnail,
	'components/file-upload': FileUploadThumbnail,
	'components/image-cropper': ImageCropperThumbnail,
	'components/input': InputThumbnail,
	'components/notification': NotificationThumbnail,
	'components/pagination': PaginationThumbnail,
	'components/popover': PopoverThumbnail,
	'components/radio': RadioThumbnail,
	'components/select': SelectThumbnail,
	'components/slider': SliderThumbnail,
	'components/switch': SwitchThumbnail,
	'components/tabs': TabsThumbnail,
};

export const previewComponents: ComponentInfo[] = componentCatalog.map((category) => ({
	...category,
	thumbnail: thumbnails[category.path],
}));
