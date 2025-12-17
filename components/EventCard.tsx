
import Link from "next/link"
import Image from "next/image"

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {
    return (
        <Link href={`/events/${slug}`} id="event-card">
            <div id="event-card">
                <Image src={image} alt={title} width={410} height={300} className="poster" />
                <div className="info">
                    <p className="title">{title}</p>
                    <p className="location">{location}</p>
                    <p className="date-time">{date} | {time}</p>
                </div>
            </div>
        </Link>
    )
}

export default EventCard