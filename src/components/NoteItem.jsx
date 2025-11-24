import React from "react";
import NoteItemContent from "./NoteItemContent";
import NoteItemButton from "./NoteItemButton";

function NoteItem({ id, title, createdAt, archived, body, onDelete, onArchived }) {
    return(
        <div className="note-item">
            <NoteItemContent title={title} createdAt={createdAt} body={body} />
            <NoteItemButton id={id} archived={archived} onDelete={onDelete} onArchived={onArchived}/>
        </div>
    )
}

export default NoteItem;