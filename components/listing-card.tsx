import Image from "next/image";
import type { Listing } from "../lib/mock-listings";

function percentSold(ticketSold: number, ticketAmount: number) {
  if (ticketAmount === 0) {
    return 0;
  }

  return Math.min(100, Math.round((ticketSold / ticketAmount) * 100));
}

export function ListingCard({ listing }: { listing: Listing }) {
  const sold = percentSold(listing.ticketSold, listing.ticketAmount);

  return (
    <article
      className={`listing-card glass-panel${listing.featured ? " listing-card--featured" : ""}`}
    >
      <div className="listing-card__media">
        <Image src={listing.image} alt={listing.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        <div className="listing-card__badge">{listing.featured ? "Special" : "Open"}</div>
      </div>
      <div className="listing-card__body">
        <div className="listing-card__title-row">
          <div>
            <div className="listing-card__key">Listing</div>
            <h3 className="listing-card__title">{listing.name}</h3>
          </div>
          <div>
            <div className="listing-card__key">Ends In</div>
            <div className="listing-card__value">{listing.endsIn}</div>
          </div>
        </div>

        <div className="progress-track" aria-label="Ticket progress">
          <div className="progress-fill" style={{ width: `${sold}%` }} />
        </div>

        <div className="listing-card__stats">
          <div>
            <div className="listing-card__key">Price</div>
            <div className="listing-card__value">{listing.price}</div>
          </div>
          <div>
            <div className="listing-card__key">Per Ticket</div>
            <div className="listing-card__value">{listing.pricePerTicket}</div>
          </div>
        </div>

        <div className="listing-card__meta">
          <div>
            <div className="listing-card__key">Ticket Progress</div>
            <div className="listing-card__value">
              {listing.ticketSold}/{listing.ticketAmount}
            </div>
          </div>
          <div>
            <div className="listing-card__key">Listing Type</div>
            <div className="listing-card__value">{listing.listingType}</div>
          </div>
          <div>
            <div className="listing-card__key">Token Standard</div>
            <div className="listing-card__value">{listing.tokenStandard}</div>
          </div>
          <div>
            <div className="listing-card__key">Status</div>
            <div className="listing-card__value">{sold > 0 ? `${sold}% sold` : "Fresh drop"}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
