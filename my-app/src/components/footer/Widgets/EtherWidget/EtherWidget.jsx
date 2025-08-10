import Title from '../common/Title/Title';
import TVProgramsList from '../common/Lists/TVProgramsList'

// выводит программу "Эфира"
export default function EtherWidget({ title, items }) {
    return (
        <div className="Ether-widget">
            <Title title={title} />
            <TVProgramsList items={items} />
        </div>
    );
}