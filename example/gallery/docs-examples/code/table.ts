/** Source for previews in table.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const tableCode: Partial<Record<string, string>> = {
  'table-basic': `import { Table } from '@nh-kng/react-native-heroui';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

export function TableBasic() {
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column id="name" isRowHeader>
              Name
            </Table.Column>
            <Table.Column id="role">Role</Table.Column>
            <Table.Column id="status">Status</Table.Column>
            <Table.Column id="email" minWidth={140}>Email</Table.Column>
          </Table.Header>
          <Table.Body>
            {members.map((member) => (
              <Table.Row key={member.id} id={member.id}>
                <Table.Cell>{member.name}</Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>{member.status}</Table.Cell>
                <Table.Cell>{member.email}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
  'table-secondary-variant': `import { Table } from '@nh-kng/react-native-heroui';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

export function TableSecondaryVariant() {
  return (
    <Table variant="secondary">
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column id="name" isRowHeader>
              Name
            </Table.Column>
            <Table.Column id="role">Role</Table.Column>
            <Table.Column id="status">Status</Table.Column>
            <Table.Column id="email" minWidth={140}>Email</Table.Column>
          </Table.Header>
          <Table.Body>
            {members.map((member) => (
              <Table.Row key={member.id} id={member.id}>
                <Table.Cell>{member.name}</Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>{member.status}</Table.Cell>
                <Table.Cell>{member.email}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
  'table-sorting': `import { Table, type TableSortDescriptor } from '@nh-kng/react-native-heroui';
import { useMemo, useState } from 'react';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

const sortableMembers = [
  ...members,
  {
    id: 'emily',
    name: 'Emily Davis',
    role: 'Product Manager',
    status: 'Inactive',
    email: 'emily@acme.com',
  },
];

type MemberColumn = 'name' | 'role' | 'status' | 'email';

function isMemberColumn(column: string): column is MemberColumn {
  return column === 'name' || column === 'role' || column === 'status' || column === 'email';
}

export function TableSorting() {
  const [sortDescriptor, setSortDescriptor] = useState<TableSortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });
  const sortedMembers = useMemo(() => {
    const column = sortDescriptor.column;
    if (!isMemberColumn(column)) return sortableMembers;
    return [...sortableMembers].sort((a, b) => {
      const cmp = a[column].localeCompare(b[column]);
      return sortDescriptor.direction === 'descending' ? -cmp : cmp;
    });
  }, [sortDescriptor]);
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          accessibilityLabel="Sortable table"
          className="min-w-[600px]"
          sortDescriptor={sortDescriptor}
          onSortChange={setSortDescriptor}>
          <Table.Header>
            <Table.Column allowsSorting isRowHeader id="name">
              Name
            </Table.Column>
            <Table.Column allowsSorting id="role">
              Role
            </Table.Column>
            <Table.Column allowsSorting id="status">
              Status
            </Table.Column>
            <Table.Column allowsSorting id="email" minWidth={140}>
              Email
            </Table.Column>
          </Table.Header>
          <Table.Body>
            {sortedMembers.map((member) => (
              <Table.Row key={member.id} id={member.id}>
                <Table.Cell>{member.name}</Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>{member.status}</Table.Cell>
                <Table.Cell>{member.email}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
  'table-selection': `import { Table, type TableSelection } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

export function TableSelection() {
  const [selectedKeys, setSelectedKeys] = useState<TableSelection>(new Set());
  return (
    <View className="gap-3">
      <Table>
        <Table.ScrollContainer>
          <Table.Content
            accessibilityLabel="Table with selection"
            className="min-w-[600px]"
            selectedKeys={selectedKeys}
            selectionMode="multiple"
            onSelectionChange={setSelectedKeys}>
            <Table.Header>
              <Table.Column id="select" className="pe-0" width={48}>
                <Table.SelectionCheckbox accessibilityLabel="Select all" />
              </Table.Column>
              <Table.Column id="name" isRowHeader>
                Name
              </Table.Column>
              <Table.Column id="role">Role</Table.Column>
              <Table.Column id="status">Status</Table.Column>
              <Table.Column id="email" minWidth={140}>Email</Table.Column>
            </Table.Header>
            <Table.Body>
              {members.map((member) => (
                <Table.Row key={member.id} id={member.id} textValue={member.name}>
                  <Table.Cell className="pe-0">
                    <Table.SelectionCheckbox accessibilityLabel={\`Select \${member.name}\`} />
                  </Table.Cell>
                  <Table.Cell>{member.name}</Table.Cell>
                  <Table.Cell>{member.role}</Table.Cell>
                  <Table.Cell>{member.status}</Table.Cell>
                  <Table.Cell>{member.email}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
      <Text className="text-sm text-muted">
        Selected:{' '}
        <Text className="font-medium">
          {selectedKeys === 'all'
            ? 'All'
            : selectedKeys.size > 0
              ? Array.from(selectedKeys).join(', ')
              : 'None'}
        </Text>
      </Text>
    </View>
  );
}`,
  'table-pagination': `import { Pagination, Table } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

const sortableMembers = [
  ...members,
  {
    id: 'emily',
    name: 'Emily Davis',
    role: 'Product Manager',
    status: 'Inactive',
    email: 'emily@acme.com',
  },
];

const pagedMembers = [
  ...sortableMembers,
  {
    id: 'davis',
    name: 'Davis Wilson',
    role: 'Lead Designer',
    status: 'Active',
    email: 'davis@acme.com',
  },
  {
    id: 'olivia',
    name: 'Olivia Martinez',
    role: 'Frontend Engineer',
    status: 'Active',
    email: 'olivia@acme.com',
  },
  {
    id: 'james',
    name: 'James Taylor',
    role: 'Backend Engineer',
    status: 'Active',
    email: 'james@acme.com',
  },
];

const ROWS_PER_PAGE = 4;

export function TablePagination() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(pagedMembers.length / ROWS_PER_PAGE);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const start = (page - 1) * ROWS_PER_PAGE;
  const pageMembers = pagedMembers.slice(start, start + ROWS_PER_PAGE);
  const end = Math.min(page * ROWS_PER_PAGE, pagedMembers.length);
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel="Table with pagination" className="min-w-[600px]">
          <Table.Header>
            <Table.Column id="name" isRowHeader>
              Name
            </Table.Column>
            <Table.Column id="role">Role</Table.Column>
            <Table.Column id="status">Status</Table.Column>
            <Table.Column id="email" minWidth={140}>Email</Table.Column>
          </Table.Header>
          <Table.Body>
            {pageMembers.map((member) => (
              <Table.Row key={member.id} id={member.id}>
                <Table.Cell>{member.name}</Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>{member.status}</Table.Cell>
                <Table.Cell>{member.email}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      <Table.Footer>
        <Pagination size="sm">
          <Pagination.Summary>
            {\`\${start + 1} to \${end} of \${pagedMembers.length} results\`}
          </Pagination.Summary>
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous
                isDisabled={page === 1}
                onPress={() => setPage((p) => Math.max(1, p - 1))}>
                <Pagination.PreviousIcon />
                Prev
              </Pagination.Previous>
            </Pagination.Item>
            {pages.map((p) => (
              <Pagination.Item key={p}>
                <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                  {p}
                </Pagination.Link>
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next
                isDisabled={page === totalPages}
                onPress={() => setPage((p) => Math.min(totalPages, p + 1))}>
                Next
                <Pagination.NextIcon />
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
      </Table.Footer>
    </Table>
  );
}`,
  'table-empty-state': `import { EmptyState, Icon, Table } from '@nh-kng/react-native-heroui';
import { Text } from 'react-native';

export function TableEmptyState() {
  return (
    <Table className="min-h-[200px]">
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel="Empty table" className="web:h-full web:min-w-[600px]">
          <Table.Header>
            <Table.Column id="name" isRowHeader>
              Name
            </Table.Column>
            <Table.Column id="role">Role</Table.Column>
            <Table.Column id="status">Status</Table.Column>
            <Table.Column id="email" minWidth={140}>Email</Table.Column>
          </Table.Header>
          <Table.Body
            emptyState={
              <EmptyState className="flex w-full flex-col items-center justify-center gap-4 native:min-h-36 web:h-full">
                <Icon name="tray" size="xl" className="text-muted" />
                <Text className="text-sm text-muted">No results found</Text>
              </EmptyState>
            }>
            {[]}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
  'table-custom-cells': `import {
  Avatar,
  Button,
  Chip,
  Icon,
  Table,
  type IconName,
  type TableSelection,
  type TableSortDescriptor,
} from '@nh-kng/react-native-heroui';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

export function TableSelection() {
  const [selectedKeys, setSelectedKeys] = useState<TableSelection>(new Set());
  return (
    <View className="gap-3">
      <Table>
        <Table.ScrollContainer>
          <Table.Content
            accessibilityLabel="Table with selection"
            className="min-w-[600px]"
            selectedKeys={selectedKeys}
            selectionMode="multiple"
            onSelectionChange={setSelectedKeys}>
            <Table.Header>
              <Table.Column id="select" className="pe-0" width={48}>
                <Table.SelectionCheckbox accessibilityLabel="Select all" />
              </Table.Column>
              <Table.Column id="name" isRowHeader>
                Name
              </Table.Column>
              <Table.Column id="role">Role</Table.Column>
              <Table.Column id="status">Status</Table.Column>
              <Table.Column id="email" minWidth={140}>Email</Table.Column>
            </Table.Header>
            <Table.Body>
              {members.map((member) => (
                <Table.Row key={member.id} id={member.id} textValue={member.name}>
                  <Table.Cell className="pe-0">
                    <Table.SelectionCheckbox accessibilityLabel={\`Select \${member.name}\`} />
                  </Table.Cell>
                  <Table.Cell>{member.name}</Table.Cell>
                  <Table.Cell>{member.role}</Table.Cell>
                  <Table.Cell>{member.status}</Table.Cell>
                  <Table.Cell>{member.email}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
      <Text className="text-sm text-muted">
        Selected:{' '}
        <Text className="font-medium">
          {selectedKeys === 'all'
            ? 'All'
            : selectedKeys.size > 0
              ? Array.from(selectedKeys).join(', ')
              : 'None'}
        </Text>
      </Text>
    </View>
  );
}

const statusColorMap = {
  Active: 'success',
  Inactive: 'danger',
  'On Leave': 'warning',
} as const;

const workers = [
  {
    id: 4586932,
    name: 'Kate Moore',
    email: 'kate@acme.com',
    imageUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    role: 'Chief Executive Officer',
    status: 'Active',
  },
  {
    id: 5273849,
    name: 'John Smith',
    email: 'john@acme.com',
    imageUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    role: 'Chief Technology Officer',
    status: 'Active',
  },
  {
    id: 7492836,
    name: 'Sara Johnson',
    email: 'sara@acme.com',
    imageUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    role: 'Chief Marketing Officer',
    status: 'On Leave',
  },
  {
    id: 8293746,
    name: 'Michael Brown',
    email: 'michael@acme.com',
    imageUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    role: 'Chief Financial Officer',
    status: 'Active',
  },
  {
    id: 1234567,
    name: 'Emily Davis',
    email: 'emily@acme.com',
    imageUrl: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    role: 'Product Manager',
    status: 'Inactive',
  },
] as const;

type WorkerColumn = 'id' | 'name' | 'role' | 'status';

function isWorkerColumn(column: string): column is WorkerColumn {
  return column === 'id' || column === 'name' || column === 'role' || column === 'status';
}

function IconButton({
  icon,
  label,
  variant = 'tertiary',
}: {
  icon: IconName;
  label: string;
  variant?: 'ghost' | 'tertiary' | 'danger-soft';
}) {
  return (
    <Button
      isIconOnly
      size="sm"
      variant={variant}
      webProps={{ 'aria-label': label }}
      nativeProps={{ accessibilityLabel: label }}>
      <Icon name={icon} />
    </Button>
  );
}

export function TableCustomCells() {
  const [selectedKeys, setSelectedKeys] = useState<TableSelection>(new Set());
  const [sortDescriptor, setSortDescriptor] = useState<TableSortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });
  const sortedWorkers = useMemo(() => {
    const column = sortDescriptor.column;
    if (!isWorkerColumn(column)) return workers;
    return [...workers].sort((a, b) => {
      const cmp = String(a[column]).localeCompare(String(b[column]));
      return sortDescriptor.direction === 'descending' ? -cmp : cmp;
    });
  }, [sortDescriptor]);
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          accessibilityLabel="Table with custom cells"
          className="min-w-[800px]"
          selectedKeys={selectedKeys}
          selectionMode="multiple"
          sortDescriptor={sortDescriptor}
          onSelectionChange={setSelectedKeys}
          onSortChange={setSortDescriptor}>
          <Table.Header>
            <Table.Column id="select" className="pe-0" width={48}>
              <Table.SelectionCheckbox accessibilityLabel="Select all" />
            </Table.Column>
            <Table.Column allowsSorting isRowHeader id="id">
              Worker ID
            </Table.Column>
            <Table.Column allowsSorting id="name" minWidth={200}>
              Member
            </Table.Column>
            <Table.Column allowsSorting id="role" minWidth={208}>
              Role
            </Table.Column>
            <Table.Column allowsSorting id="status" minWidth={100}>
              Status
            </Table.Column>
            <Table.Column id="actions" className="text-end">
              Actions
            </Table.Column>
          </Table.Header>
          <Table.Body>
            {sortedWorkers.map((worker) => (
              <Table.Row key={worker.id} id={String(worker.id)} textValue={worker.name}>
                <Table.Cell className="pe-0">
                  <Table.SelectionCheckbox accessibilityLabel={\`Select \${worker.name}\`} />
                </Table.Cell>
                <Table.Cell className="font-medium">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-sm font-medium text-foreground">{\`#\${worker.id}\`}</Text>
                    <IconButton icon="copy" label={\`Copy ID #\${worker.id}\`} variant="ghost" />
                  </View>
                </Table.Cell>
                <Table.Cell>
                  <View className="flex-row items-center gap-3">
                    <Avatar size="sm">
                      <Avatar.Image alt={worker.name} src={worker.imageUrl} />
                      <Avatar.Fallback>
                        {worker.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </Avatar.Fallback>
                    </Avatar>
                    <View>
                      <Text className="text-xs text-foreground">{worker.name}</Text>
                      <Text className="text-xs text-muted">{worker.email}</Text>
                    </View>
                  </View>
                </Table.Cell>
                <Table.Cell>{worker.role}</Table.Cell>
                <Table.Cell>
                  <Chip color={statusColorMap[worker.status]} size="sm" variant="soft">
                    {worker.status}
                  </Chip>
                </Table.Cell>
                <Table.Cell>
                  <View className="flex-row items-center gap-1">
                    <IconButton icon="eye" label={\`View \${worker.name}\`} />
                    <IconButton icon="pencil" label={\`Edit \${worker.name}\`} />
                    <IconButton icon="trash-bin" label={\`Delete \${worker.name}\`} variant="danger-soft" />
                  </View>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
  'table-custom-styles': `import { Table } from '@nh-kng/react-native-heroui';

const members = [
  { id: 'kate', name: 'Kate Moore', role: 'CEO', status: 'Active', email: 'kate@acme.com' },
  { id: 'john', name: 'John Smith', role: 'CTO', status: 'Active', email: 'john@acme.com' },
  { id: 'sara', name: 'Sara Johnson', role: 'CMO', status: 'On Leave', email: 'sara@acme.com' },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'CFO',
    status: 'Active',
    email: 'michael@acme.com',
  },
];

const headerCell =
  'text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400';

const rowClass = 'border-t border-border/60 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/50';

export function TableCustomStyles() {
  return (
    <Table className="w-full max-w-2xl overflow-hidden rounded-xl border border-border/80 shadow-sm">
      <Table.ScrollContainer>
        <Table.Content accessibilityLabel="Team members" className="min-w-[600px]">
          <Table.Header className="bg-neutral-100/80 dark:bg-neutral-800/80">
            <Table.Column id="name" isRowHeader className={headerCell}>
              Name
            </Table.Column>
            <Table.Column id="role" className={headerCell}>
              Role
            </Table.Column>
            <Table.Column id="status" className={headerCell}>
              Status
            </Table.Column>
          </Table.Header>
          <Table.Body>
            {members.slice(0, 3).map((member, index) => (
              <Table.Row
                key={member.id}
                id={member.id}
                className={\`\${rowClass}\${index % 2 === 1 ? ' bg-neutral-50/50 dark:bg-neutral-900/30' : ''}\`}>
                <Table.Cell className="font-medium text-neutral-900 dark:text-neutral-100">
                  {member.name}
                </Table.Cell>
                <Table.Cell>{member.role}</Table.Cell>
                <Table.Cell>{member.status === 'On Leave' ? 'On leave' : member.status}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
};
