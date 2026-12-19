import { useEffect, useState } from "react";
import { formatPrice, basketTotal, filterBread } from "./utils";

export function BreadCard({ bread, onAdd, onDelete }) {
    return (
        <li className="card">
            <h3>{bread.name}</h3>
            <p>{formatPrice(bread.price)}</p>
            <span>{bread.status}</span>
            {/* TODO: if the bread is not in stock, show a "Sold out" badge */}
            <div>
                <button onClick={onAdd(bread)}>Add to basket</button>
                {/* TODO: the Add button must be disabled when the bread is not in stock */}
                <button aria-label={"Delete " + bread.name} onClick={() => onDelete(bread)}>
                    ✕
                </button>
            </div>
        </li>
    );
}

export default function App({ api }) {
    const [bread, setBread] = useState([]);
    const [basket, setBasket] = useState([]);
    const [search, setSearch] = useState("");
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    // TODO: add state for loading and for an error message

    useEffect(() => {
        async function load() {
            try {
                const data = await api.getBread();
                setBread(data);
            } catch (err) {
                // nothing happens when it fails
            }
        }
        load();
    }, [api]);

    function addToBasket(item) {
        basket.push({ bread: item, pieces: 1 });
        setBasket(basket);
    }

    async function addBread(event) {
        event.preventDefault();
        const created = await api.addBread({ name: name, price: price });
        setBread([created, ...bread]);
        // TODO: ignore empty names, trim the name, send the price as a Number, clear the inputs
    }

    async function deleteBread(item) {
        await api.removeBread(item._id);
        // TODO: remove the bread from the list AND from the basket
    }

    const visible = filterBread(bread, search);

    return (
        <div>
            <h1>Takoradi Bread House</h1>

            <form onSubmit={addBread}>
                <label htmlFor="bread-name">Bread name</label>
                <input id="bread-name" value={name} onChange={(e) => setName(e.target.value)} />
                <label htmlFor="bread-price">Price</label>
                <input id="bread-price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                <button type="submit">Add bread</button>
            </form>

            <div>
                <label htmlFor="search">Search bread</label>
                <input id="search" onChange={(e) => setSearch(e.target.value)} />
            </div>

            {/* TODO: show the error message, the "Loading..." text, and "No bread matches your search." */}
            <ul id="bread">
                {visible.map((item) => (
                    <BreadCard bread={item} onAdd={addToBasket} onDelete={deleteBread} />
                ))}
            </ul>

            <section id="basket">
                <h2>Your basket</h2>
                <ul>
                    {basket.map((line) => (
                        <li>{line.bread.name} x {line.pieces} pc</li>
                    ))}
                </ul>
                <p>Total: {formatPrice(basketTotal(basket))}</p>
                {/* TODO: "Your basket is empty." when there is nothing in it, and a "Clear basket" button */}
            </section>
        </div>
    );
}
