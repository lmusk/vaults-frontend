import React from 'react';
import { styled } from '@mui/material/styles';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { CusBreadcrumbsProps } from './types';

const StyledBreadcrumb = styled(Chip)(({ theme }) => {

    return {
        // backgroundColor,
        height: theme.spacing(7),
        color: theme.palette.text.primary,
        fontWeight: theme.typography.fontWeightRegular,
        '&:hover, &:focus': {
            //   backgroundColor: emphasize(backgroundColor, 0.06),
        },
        '&:active': {
            boxShadow: theme.shadows[1],
            //   backgroundColor: emphasize(backgroundColor, 0.12),
        },
    };
}) as typeof Chip; // TypeScript only: need a type cast here because https://github.com/Microsoft/TypeScript/issues/26591

export default function CustomizedBreadcrumbs(props: CusBreadcrumbsProps) {
    const { crumbs } = props
    return (
        <div role="presentation" >
            <Breadcrumbs aria-label="breadcrumb">
                {
                    crumbs.map((item: string, i: number) => (
                        <StyledBreadcrumb
                            label={item}
                            key={i}
                            component="a"
                            icon={i === 0 ? <Icon icon='tabler:home' fontSize={20} /> : <Icon icon='tabler:code' fontSize={20} />}
                        />
                    ))
                }
            </Breadcrumbs>
        </div>
    );
}
