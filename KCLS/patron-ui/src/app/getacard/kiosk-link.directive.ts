import {Directive, HostBinding, Input} from '@angular/core';
import {KioskService} from '../kiosk.service';

/**
 * An external link that opens in a new tab, so the page it sits on (e.g.
 * the confirmation page showing a new card number) stays open.
 *
 * Kiosks show no links that navigate away from the app.  In kiosk mode
 * the href is dropped, leaving an inert, unfocusable anchor that reads as
 * plain text, so templates need only one copy of the surrounding prose.
 */
@Directive({selector: 'a[gacLink]'})
export class GacLinkDirective {

    @Input() gacLink = '';

    constructor(private kiosk: KioskService) {}

    @HostBinding('attr.href') get href(): string | null {
        return this.kiosk.active ? null : this.gacLink;
    }

    @HostBinding('attr.target') get target(): string | null {
        return this.kiosk.active ? null : '_blank';
    }

    @HostBinding('attr.rel') get rel(): string | null {
        return this.kiosk.active ? null : 'noopener';
    }
}
