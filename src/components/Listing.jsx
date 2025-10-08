import React from "react";
import ListItem from "./ListItem";

export default function Listing(props) {
    const {items} = props;

    return (
        <div className="item-list">
            {items.map((o) => <ListItem item={o} key={o.listing_id} />)}
        </div>
    );

}

Listing.defaultProps = {
    items: [],
};