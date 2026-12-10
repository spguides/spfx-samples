import * as React from 'react';
import FullCalendar from '@fullcalendar/react';
import themePlugin from '@fullcalendar/react/themes/monarch';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/monarch/theme.css';
import '@fullcalendar/react/themes/monarch/palettes/blue.css';
import { Panel, PanelType, MessageBar, MessageBarType } from '@fluentui/react';

import styles from './EventsCalendar.module.scss';
import { IEventsCalendarProps } from './IEventsCalendarProps';
import { EventService } from '../services/EventService';
import { IEventListItem, CATEGORY_COLORS, DEFAULT_COLOR } from '../models/ICalendarEvent';

const EventsCalendar: React.FC<IEventsCalendarProps> = (props) => {
  const { sp, listName, timeZone, title } = props;
  const [selected, setSelected] = React.useState<IEventListItem | undefined>(undefined);
  const [error, setError] = React.useState<string>('');

  const service = React.useMemo(() => new EventService(sp), [sp]);

  // FullCalendar calls this with the visible range every time the view or month changes
  const loadEvents = React.useCallback(
    async (info: { start: Date; end: Date }) => {
      if (!listName) {
        return [];
      }
      try {
        const items = await service.getEvents(listName, info.start, info.end);
        setError('');
        return items.map((item) => ({
          id: String(item.Id),
          title: item.Title,
          start: item.EventDate,
          end: item.EndDate || undefined,
          allDay: item.AllDayEvent,
          color: CATEGORY_COLORS[item.Category || ''] || DEFAULT_COLOR,
          extendedProps: { item }
        }));
      } catch {
        setError(`Could not read the list "${listName}". Check the list name in the web part settings.`);
        return [];
      }
    },
    [service, listName]
  );

  const formatWhen = (item: IEventListItem): string => {
    const tz = timeZone === 'local' ? undefined : timeZone;
    const day: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: tz };
    const time: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', timeZone: tz };
    const start = new Date(item.EventDate);
    if (item.AllDayEvent) {
      return `${start.toLocaleDateString('en-US', day)} (all day)`;
    }
    const end = item.EndDate ? new Date(item.EndDate) : start;
    return `${start.toLocaleDateString('en-US', day)}, ${start.toLocaleTimeString('en-US', time)} - ` +
      end.toLocaleTimeString('en-US', { ...time, timeZoneName: 'short' });
  };

  return (
    <section className={styles.eventsCalendar}>
      <div className={styles.header}>
        {title && <h2 className={styles.title}>{title}</h2>}
        <div className={styles.legend}>
          {Object.keys(CATEGORY_COLORS).map((c) => (
            <span key={c} className={styles.legendItem}>
              <span className={styles.swatch} style={{ backgroundColor: CATEGORY_COLORS[c] }} />
              {c}
            </span>
          ))}
        </div>
      </div>
      {!listName && <MessageBar>Open the web part settings and enter the name of your events list.</MessageBar>}
      {error && <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>}

      <FullCalendar
        key={`${listName}|${timeZone}`}
        plugins={[themePlugin, dayGridPlugin, timeGridPlugin]}
        initialView="dayGridMonth"
        timeZone={timeZone}
        headerToolbar={{ start: 'prev,next today', center: 'title', end: 'dayGridMonth,timeGridWeek' }}
        aspectRatio={2.9}
        fixedWeekCount={false}
        dayMaxEvents={3}
        eventDisplay="block"
        views={{ timeGridWeek: { height: 'auto' } }}
        slotDuration="01:00:00"
        slotMinTime="08:00:00"
        slotMaxTime="20:00:00"
        events={loadEvents}
        eventClick={(arg) => {
          arg.jsEvent.preventDefault();
          setSelected(arg.event.extendedProps.item as IEventListItem);
        }}
      />

      <Panel
        isOpen={!!selected}
        type={PanelType.medium}
        headerText={selected?.Title}
        onDismiss={() => setSelected(undefined)}
        closeButtonAriaLabel="Close"
      >
        {selected && (
          <dl className={styles.details}>
            <dt>When</dt>
            <dd>{formatWhen(selected)}</dd>
            <dt>Where</dt>
            <dd>{selected.Location || 'Not set'}</dd>
            <dt>Category</dt>
            <dd>
              <span className={styles.swatch} style={{ backgroundColor: CATEGORY_COLORS[selected.Category || ''] || DEFAULT_COLOR }} />
              {selected.Category || 'None'}
            </dd>
            <dt>Details</dt>
            <dd>{selected.EventDescription || 'No description'}</dd>
          </dl>
        )}
      </Panel>
    </section>
  );
};

export default EventsCalendar;
