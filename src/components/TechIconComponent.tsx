import React from 'react';
import type { TECH_ICONS } from '@/components/tech-icons';

interface TechIconComponentProps {
    icon: React.ComponentType<{ className?: string }> | undefined;
}

const TechIconComponent: React.FC<TechIconComponentProps> = ({ icon: Icon }) => {
    if (!Icon) return null;
    return <Icon className="size-5" />;
};

export default TechIconComponent;
