import { useEffect, useState } from 'react';
import { LogOut, Menu } from 'lucide-react';
import { Avatar, NamedIcon, PanelLink, SpinnerOverlay, Tooltip, cn, usePanelLocation } from '@pterodactyl/sdk';
import { Main, Slot, View, type ViewProps } from '@pterodactyl/sdk/theme';
import AreaNav from './AreaNav';

const topItem = [
    'flex h-full shrink-0 cursor-pointer items-center px-3 text-muted-foreground no-underline sm:px-6',
    'transition-colors hover:bg-black hover:text-foreground',
    'hover:shadow-[inset_0_-2px_var(--accent)] data-[status=active]:shadow-[inset_0_-2px_var(--accent)]',
].join(' ');

/** NookTheme's frame: a sticky top bar, and a sidebar on server, account and admin pages. */
export default function Shell({ model, className, children }: ViewProps<'layout.app'>) {
    const { brand, user, area } = model;
    const [open, setOpen] = useState(false);
    const { pathname } = usePanelLocation();

    // Close the drawer when one of its links navigates.
    useEffect(() => setOpen(false), [pathname]);

    return (
        <div className={cn('min-h-dvh', className)}>
            <SpinnerOverlay visible={model.signingOut} fixed />
            <header className='sticky top-0 z-40 flex h-14 items-center bg-sidebar shadow-md'>
                {area.kind !== 'dashboard' && (
                    <button
                        type='button'
                        aria-label='Menu'
                        aria-expanded={open}
                        aria-controls='abgame-sidebar'
                        onClick={() => setOpen(!open)}
                        className={cn(topItem, 'lg:hidden')}
                    >
                        <Menu className='size-5' aria-hidden />
                    </button>
                )}
                <PanelLink
                    destination={{ to: '/' }}
                    className='min-w-0 flex-1 overflow-hidden whitespace-nowrap px-4 font-header text-2xl font-medium text-foreground no-underline'
                >
                    {brand.logoUrl ? <img src={brand.logoUrl} alt={brand.name} className='h-8 w-auto' /> : brand.name}
                </PanelLink>
                <nav aria-label='Main' className='flex h-full items-center'>
                    <Slot name='nav.items.before' />
                    <View name='app.search' className={topItem} />
                    {model.links.map((link) => (
                        <Tooltip key={link.id} placement='bottom' content={link.label}>
                            <PanelLink
                                destination={link.destination}
                                exact={link.exact}
                                className={topItem}
                                aria-label={link.label}
                            >
                                {link.id === 'account' ? (
                                    <span className='flex size-5 items-center'>
                                        <Avatar name={user.uuid} image={user.avatar} />
                                    </span>
                                ) : (
                                    <NamedIcon name={link.icon} size={18} aria-hidden />
                                )}
                            </PanelLink>
                        </Tooltip>
                    ))}
                    <Tooltip placement='bottom' content='Sign Out'>
                        <button type='button' aria-label='Sign Out' onClick={model.signOut} className={topItem}>
                            <LogOut className='size-4' aria-hidden />
                        </button>
                    </Tooltip>
                    <Slot name='nav.items.after' />
                </nav>
            </header>
            <div className='lg:flex lg:items-start'>
                {area.kind !== 'dashboard' && (
                    <aside
                        id='abgame-sidebar'
                        className={cn(
                            'fixed top-14 bottom-0 left-0 z-30 w-sidebar overflow-y-auto bg-sidebar lg:sticky lg:block lg:h-[calc(100dvh-3.5rem)] lg:shrink-0',
                            open ? 'block' : 'hidden'
                        )}
                    >
                        <AreaNav area={area} />
                    </aside>
                )}
                <Main className='min-w-0 flex-1'>{children}</Main>
            </div>
        </div>
    );
}
