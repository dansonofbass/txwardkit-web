export function Symbol({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="240 160 770 940"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m626 182 355 166v232q0 44-8 73H814L704 762q-23 25-52 25H521v54l-107-93 107-95v64h154l111-110q14-14 29-14h88V400L626 270 351 400v172l-74 78q-6-25-6-70V348Z" />
      <path d="M887 683h81q-55 234-342 391Q360 922 284 689q-3-8 4-15l221-220q17-17 41-17h190v-59l118 97-118 99v-65H566L372 706q65 179 254 278 205-128 261-301Z" />
      <path d="m537 615 31-33 44 44 82-87 32 33-114 120Z" />
    </svg>
  );
}
export function Brand() {
  return (
    <span className="brand">
      <Symbol />
      <span>
        TxWardKit<span className="brand-dot">.</span>
      </span>
    </span>
  );
}
