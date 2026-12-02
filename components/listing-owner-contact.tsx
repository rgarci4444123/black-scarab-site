export default function ListingOwnerContact({ listing }: { listing: "Talent profile" | "Shop listing" }) {
  const subject = encodeURIComponent(`Black Scarab ${listing.toLowerCase()} update or removal`);
  const body = encodeURIComponent("Listing name or link: \r\nRequested change: ");
  return (
    <p id="listing-requests" className="mt-8 scroll-mt-6 border-t border-[#e2e2e5] pt-4 text-sm text-[#5d6673]">
      For listing updates or removals, email{" "}
      <a className="text-[#075fbd] hover:underline" href={`mailto:info@blackscarab.ai?subject=${subject}&body=${body}`}>
        info@blackscarab.ai
      </a>{" "}
      from the address you submitted with.
    </p>
  );
}
