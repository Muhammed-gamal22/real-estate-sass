import React from 'react'

const SettingsCardLayout = ({ cardTitle, children }) => {
    return (
        <div className="glass-card rounded-xl p-6 space-y-6">
            <h3 className="font-heading font-semibold text-foreground text-lg">{cardTitle}</h3>
            {children}
        </div>
    )
}

export default SettingsCardLayout