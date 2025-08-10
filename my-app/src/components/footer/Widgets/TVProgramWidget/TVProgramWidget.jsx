import Title from '../common/Title/Title';
import TVProgramsList from '../common/Lists/TVProgramsList'

// выводит список ТВ программ
export default function TVProgramWidget({ title, items }) {
    return (
        <div className="TV-program-widget">
            <Title title={title} />
            <TVProgramsList items={items} />
        </div>
    );
}