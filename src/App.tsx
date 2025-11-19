import {type ChangeEvent, useState} from 'react'
import './App.css'

// TODO:
// 1. Add a search input to filter by name or city (case-insensi ve)
// 2. Add two bu ons to sort by price ascending and descending
// 3. Display results in a simple table (name, city, price)
type HotelTableProps = {
    hotels: Hotel[];
};
type Hotel = { id: number; name: string; city: string; price: number };
type TableHeader = string[];
const SORT_TYPES = {
    ASCENDING: 'ascending',
    DESCENDING: 'descending',
    RANDOM: 'random',
}
type SortTypes = (typeof SORT_TYPES[keyof typeof SORT_TYPES]);
const HOTELS: Hotel[] = [
    {id: 1, name: "Agoda Palace", city: "Bangkok", price: 120},
    {id: 2, name: "Seaside View", city: "Phuket", price: 80},
    {id: 3, name: "Mountain Stay", city: "Chiang Mai", price: 100},
];

function HotelTable({hotels}: HotelTableProps) {
    const TableHeader: TableHeader = ["name", "city", "price"];
    const [query, setQuery] = useState<string>("");
    const [sortType, setSortType] = useState<SortTypes>("random");
    // keep the filtered array sorted
    const sorted: Hotel[] = [...hotels].sort((a: Hotel, b: Hotel) => {
        if (sortType === SORT_TYPES.ASCENDING) {
            return a.price - b.price
        }
        if (sortType === SORT_TYPES.DESCENDING) {
            return b.price - a.price
        }
        return -1
    });
    const filtered: Hotel[] = sorted.filter(h => {
            if (!query) return !query;
            return h.name.toLowerCase().includes(query.toLowerCase() as string) || h.city.toLowerCase().includes(query.toLowerCase() as string)
        }
    );

    return (
        <div className="container">
            <div className="table-header-actions">
                <input className='input'
                       type="text" placeholder="Search hotels by name or city..."
                       value={query}
                       onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}/>
                <div>
                    <button onClick={() => setSortType(SORT_TYPES.ASCENDING)}>
                        ⬇ Sort by price (ascending)

                    </button>
                    <button onClick={() => setSortType(SORT_TYPES.DESCENDING)}>
                        ⬆ Sort by price (descending)
                    </button>
                </div>

            </div>
            <div className="table-container">
                <table className="table">
                    <thead>
                    <tr>
                        {TableHeader.map((value: string) => (
                            <th className="table-data" key={value}>{value}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {filtered.map((h: Hotel) =>
                        <tr className="table-row" key={h.id}>
                            <td className="table-data">{h.name}</td>
                            <td className="table-data">{h.city}</td>
                            <td className="table-data">{h.price}</td>
                        </tr>
                    )}
                    </tbody>
                </table>
                {!filtered.length && (
                    <div className="no-data">No Data</div>)}
            </div>
        </div>
    )
}

function App() {
    return (
        <>
            {/* imported here instead of a file to include the styles when sharing this file */}
            <style>
                {`
                button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #1a1a1a;
  cursor: pointer;
  transition: border-color 0.25s;
}
button:hover {
  border-color: #646cff;
}
button:focus,
button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}

@media (prefers-color-scheme: light) {
  :root {
    color: #213547;
    background-color: #ffffff;
  }
  a:hover {
    color: #747bff;
  }
  button {
    background-color: #f9f9f9;
  }
}
.app {
    width: 100%;
}
.table-container {
    padding: 40px 0;
    height: 400px;
    width: 100%;
}
.table-actions {
    display: flex;

}
.table {
    width: 100%;
}
.table-data {
    padding: 10px;
    text-align: left;

}
.input {
    height: 35px;
    padding: 0 15px;
    width: 400px;

}
.table-body {
    min-height: 400px;
}
.table-row {
    line-height: 40px;
}
.no-data {
    width: 100%;
    text-align: center;
}
.table-header-actions {
    display: flex;
    justify-content: space-between;
}

                `}
            </style>
            <header className="app-header"></header>
            <main className="app">
                <HotelTable hotels={HOTELS}></HotelTable>
            </main>
            <footer className="app-footer"></footer>
        </>
    )
}

export default App
