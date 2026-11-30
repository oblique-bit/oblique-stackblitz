export const tree = {
  label: "Navigation Tree",
  items: [
    {
      id: "tree-item-1",
      label: "Tree item 1 (disabled)",
      disabled: true,
    },
    {
      id: "tree-item-2",
      label: "Tree item 2",
      labelParams: { title: "Oblique" },
      items: [
        {
          id: "tree-item-2-1",
          label: "Tree item 2.1",
        },
        {
          id: "tree-item-2-2",
          label: "Tree item 2.2",
          items: [
            {
              id: "tree-item-2-2-alpha",
              label: "Tree item 2.2#alpha",
              path: "tree-item-2-2",
              fragment: "alpha",
            },
            {
              id: "tree-item-2-2-beta",
              label: "Tree item 2.2#beta",
              path: "tree-item-2-2",
              fragment: "beta",
            },
          ],
        },
      ],
    },
  ],
};
