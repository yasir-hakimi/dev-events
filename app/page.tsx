import ExploreBtn from "@/components/explorebtn";
import EventCard from "@/components/EventCard";

import { events } from "@/lib/constants";

export default function Home() {
  return (
    <div className="">
      <h1 className="text-center">The hub for every <br /> event you can't miss  </h1>
      <p className="text-center m-5">Hackthons , Meetups , and Conferances , All in one Place </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7" id="events">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (

            <li key={event.title}>
              <EventCard {...event} />
            </li>



          ))}

        </ul>
      </div>
    </div>
  );
}
