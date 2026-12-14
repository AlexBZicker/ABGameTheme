import { NamedIcon } from '@pterodactyl/sdk';
import {
    Navigation,
    NavigationLink,
    Slot,
    type AccountArea,
    type AdminArea,
    type ServerArea,
} from '@pterodactyl/sdk/theme';

type Area = AccountArea | ServerArea | AdminArea;

const link = 'group flex items-center gap-3 px-3 py-2 text-sm text-foreground no-underline data-[status=active]:font-semibold';

/** NookTheme's squircle around each icon, filled with the active colour on the current page. */
const tile = [
    'flex size-11 shrink-0 items-center justify-center rounded-[30%] bg-background text-muted-foreground',
    'transition-colors group-hover:bg-popover',
    'group-data-[status=active]:bg-(--abgame-active) group-data-[status=active]:text-white',
].join(' ');

/** The slots of the area's navigation, which its own layout would render if it drew the navigation. */
function AreaSlot({ area, at }: { area: Area; at: 'before' | 'after' }) {
    if (area.kind === 'server') return <Slot name={`server.navigation.${at}`} data={area.server} />;
    if (area.kind === 'account') return <Slot name={`account.navigation.${at}`} />;
    return <Slot name={`panel.navigation.${at}`} />;
}

export default function AreaNav({ area }: { area: Area }) {
    const items = area.kind === 'server' && area.adminLink ? [...area.nav.items, area.adminLink] : area.nav.items;
    const label = { server: 'Server', account: 'Account', admin: 'Administration' }[area.kind];

    return (
        <nav aria-label={label} className='flex flex-col py-2'>
            <AreaSlot area={area} at='before' />
            <Navigation items={items}>
                {(item, { badge }) => (
                    <NavigationLink item={item} className={link}>
                        <span className={tile}>{item.icon && <NamedIcon name={item.icon} size={18} aria-hidden />}</span>
                        <span className='min-w-0 flex-1 break-words'>{item.label}</span>
                        {badge}
                    </NavigationLink>
                )}
            </Navigation>
            <AreaSlot area={area} at='after' />
        </nav>
    );
}
