begin;

drop policy if exists "collaborators_select"
on public.note_collaborators;

create policy "collaborators_select"
on public.note_collaborators
for select
to authenticated
using (user_id = (select auth.uid()));

commit;