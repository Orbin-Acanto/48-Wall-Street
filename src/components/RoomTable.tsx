import Link from 'next/link';

export interface RoomRow {
  name: string;
  href: string;
  size?: string;
  seated: string;
  standing: string;
  use: string;
}

export interface RoomTableProps {
  heading?: string;
  intro?: string;
  rows: RoomRow[];
}

const cell = 'px-3 py-4 align-top md:px-6';

export default function RoomTable({ heading, intro, rows }: RoomTableProps) {
  return (
    <div className="mx-auto max-w-5xl">
      {heading && (
        <h2 className="font-primary text-primary mb-4 text-center text-3xl leading-tight uppercase md:text-4xl">
          {heading}
        </h2>
      )}
      {intro && <p className="text-lead mb-8 text-center">{intro}</p>}
      <table className="font-secondary w-full border border-gray-200 bg-white text-left text-sm text-gray-700">
        <thead className="text-primary border-b border-gray-200 text-xs tracking-[0.15em] uppercase">
          <tr>
            <th scope="col" className={cell}>
              Space
            </th>
            <th scope="col" className={cell}>
              Seated
            </th>
            <th scope="col" className={cell}>
              Standing
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.name}
              className="border-b border-gray-200 last:border-b-0"
            >
              <th scope="row" className={`${cell} font-normal`}>
                <Link
                  href={row.href}
                  className="text-dark-black hover:text-primary font-semibold transition-colors duration-300"
                >
                  {row.name}
                </Link>
                {row.size && (
                  <span className="mt-1 block text-xs text-gray-500">
                    {row.size}
                  </span>
                )}
                <span className="mt-1 block leading-relaxed">{row.use}</span>
              </th>
              <td className={cell}>{row.seated}</td>
              <td className={cell}>{row.standing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
