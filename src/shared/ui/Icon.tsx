import clsx from 'clsx';
import s from './Icon.module.scss';

type IconName = 'list' | 'file' | 'down' | 'copy' | 'sliders' | 'tick'
    | 'download' | 'search' | 'truck' | 'clock' | 'close' | 'building'

interface IconProps {
    name: IconName;
    className?: string;
}

export const Icon = ({ name, className }: IconProps) => (
    <svg
        className={clsx(
            s['icon'],
            className
        )}
        aria-hidden={'true'}
    >
        <use
            href={'#' + name}
        />
    </svg>
);
