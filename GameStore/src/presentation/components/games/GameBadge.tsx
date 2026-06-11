interface Props {
    label: string;
    color?: string;
}

export const GameBadge = ({label, color}: Props) => {
    return(
        <div className="bg-gray-200 text-white">
            {color}
            <span className="inline-block px-2 py-1 rounded-full text-sm font semibold">{label} </span>
        </div>
    )
}