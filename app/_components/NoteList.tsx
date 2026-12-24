interface Note {
  key: string;
  title: string;
  body: string;
}

interface NoteListProps {
  title: string;
  notes: Note[];
}

/** Features that words explain better than a picture. */
export function NoteList({ title, notes }: NoteListProps) {
  return (
    <div>
      <h3 className="text-h3 font-bold tracking-tight">{title}</h3>
      <dl className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <div key={note.key} className="border-t border-ink pt-4">
            <dt className="text-body font-bold">{note.title}</dt>
            <dd className="mt-1 text-pretty text-body text-copy">{note.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
