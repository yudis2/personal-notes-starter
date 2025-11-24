import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onDelete, onArchived }) {
    return (
        <div className="notes-list">
            { notes.length === 0 ? (
                <p className="note-list__empty-message">Tidak ada Catatan</p>
            ) : (
                notes.map((note) => (
                    <NoteItem {...note} key={note.id} onDelete={onDelete} onArchived={onArchived} />
                ))
            )}
        </div>
    );
}

export default NoteList;
