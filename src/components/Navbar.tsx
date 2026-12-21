import { sectionPages, type SectionPage } from '@/pages/Home/sectionPages'

type NavbarProps = {
  activePage: SectionPage
  onPageChange: (page: SectionPage) => void
}

function Navbar({ activePage, onPageChange }: NavbarProps) {
  return (
    <nav
      aria-label="Event sections"
      className="flex w-full overflow-x-auto px-4 py-8"
    >
      <div className="mx-auto flex w-max items-start gap-2 sm:gap-3">
        {sectionPages.map(({ id, label }) => {
          const isActive = activePage === id

          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onPageChange(id)}
              className="group flex shrink-0 flex-col items-center gap-1 bg-transparent p-0 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#032540]"
            >
              <span
                className={`block transition-[width,height,background-color,border-color] duration-200 ${
                  isActive
                    ? 'size-[5.375rem] border-[5px] border-[#032540] bg-[#53C2D2]'
                    : 'size-16 border-0 bg-[#064273] group-hover:bg-[#167B8D]'
                }`}
              />
              <span
                aria-hidden="true"
                className={`h-7 font-pixelify text-2xl leading-7 text-[#064273] ${
                  isActive ? 'visible' : 'invisible'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default Navbar
