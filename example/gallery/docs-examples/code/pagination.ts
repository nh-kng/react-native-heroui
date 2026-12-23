/** Source for previews in pagination.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const paginationCode: Partial<Record<string, string>> = {
  'pagination-basic': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

export function PaginationBasic() {
  const [page, setPage] = useState(1);
  const totalPages = 3;
  return (
    <Pagination className="justify-center">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            Previous
          </Pagination.Previous>
        </Pagination.Item>
        <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
  'pagination-sizes': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

function SizePagination({ size }: { size: 'sm' | 'md' | 'lg' }) {
  const [page, setPage] = useState(1);
  const totalPages = 3;
  return (
    <View className="gap-2">
      <Text className="text-center text-xs font-medium capitalize text-muted">{size}</Text>
      <Pagination className="justify-center" size={size}>
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
              <Pagination.PreviousIcon />
              Previous
            </Pagination.Previous>
          </Pagination.Item>
          <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
          <Pagination.Item>
            <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
              Next
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </View>
  );
}

export function PaginationSizes() {
  return (
    <View className="gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <SizePagination key={size} size={size} />
      ))}
    </View>
  );
}`,
  'pagination-disabled': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

export function PaginationDisabled() {
  const [page, setPage] = useState(1);
  return (
    <Pagination className="justify-center">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            Previous
          </Pagination.Previous>
        </Pagination.Item>
        <PageLinks page={page} totalPages={3} onPageChange={setPage} />
        <Pagination.Item>
          <Pagination.Next isDisabled onPress={() => setPage((p) => p + 1)}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
  'pagination-simple-prev-next': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function PaginationSimplePrevNext() {
  const [page, setPage] = useState(1);
  const totalPages = 10;
  const itemsPerPage = 5;
  const totalItems = 50;
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);
  return (
    <Pagination className="w-full">
      <Pagination.Summary>{\`\${startItem} to \${endItem} of \${totalItems} invoices\`}</Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            Prev
          </Pagination.Previous>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
  'pagination-controlled': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

function ResultsPagination({ className }: { className?: string }) {
  const [page, setPage] = useState(1);
  const totalPages = 12;
  const itemsPerPage = 10;
  const totalItems = 120;
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);
  return (
    <Pagination className={className}>
      <Pagination.Summary>{\`Showing \${startItem}-\${endItem} of \${totalItems} results\`}</Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            Previous
          </Pagination.Previous>
        </Pagination.Item>
        <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}

export function PaginationControlled() {
  return <ResultsPagination />;
}`,
  'pagination-with-ellipsis': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { View } from 'react-native';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

export function PaginationWithEllipsis() {
  const [page, setPage] = useState(1);
  const totalPages = 12;
  return (
    <View className="w-full max-w-2xs sm:max-w-full">
      <Pagination className="justify-center">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
              <Pagination.PreviousIcon />
              Previous
            </Pagination.Previous>
          </Pagination.Item>
          <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
          <Pagination.Item>
            <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
              Next
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </View>
  );
}`,
  'pagination-with-summary': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

function ResultsPagination({ className }: { className?: string }) {
  const [page, setPage] = useState(1);
  const totalPages = 12;
  const itemsPerPage = 10;
  const totalItems = 120;
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);
  return (
    <Pagination className={className}>
      <Pagination.Summary>{\`Showing \${startItem}-\${endItem} of \${totalItems} results\`}</Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            Previous
          </Pagination.Previous>
        </Pagination.Item>
        <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}

export function PaginationWithSummary() {
  return <ResultsPagination className="w-full" />;
}`,
  'pagination-custom-icons': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

function pageNumbers(page: number, totalPages: number) {
  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  }
  pages.push(1);
  if (page > 3) pages.push('ellipsis');
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

function PageLinks({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return pageNumbers(page, totalPages).map((p, i) =>
    p === 'ellipsis' ? (
      <Pagination.Item key={\`ellipsis-\${i}\`}>
        <Pagination.Ellipsis />
      </Pagination.Item>
    ) : (
      <Pagination.Item key={p}>
        <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
          {String(p)}
        </Pagination.Link>
      </Pagination.Item>
    )
  );
}

export function PaginationCustomIcons() {
  const [page, setPage] = useState(1);
  const totalPages = 3;
  return (
    <Pagination className="justify-center">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon>
              <Text className="text-sm text-foreground">←</Text>
            </Pagination.PreviousIcon>
            Back
          </Pagination.Previous>
        </Pagination.Item>
        <PageLinks page={page} totalPages={totalPages} onPageChange={setPage} />
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            Forward
            <Pagination.NextIcon>
              <Text className="text-sm text-foreground">→</Text>
            </Pagination.NextIcon>
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
  'pagination-custom-styles': `import { Pagination } from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text } from 'react-native';

const linkClass = 'text-muted hover:bg-surface hover:text-foreground';

const activeClass = 'bg-accent text-accent-foreground hover:bg-accent-hover';

export function PaginationCustomStyles() {
  const [page, setPage] = useState(2);
  return (
    <Pagination className="justify-center">
      <Pagination.Content className="gap-1 rounded-xl bg-default p-1">
        <Pagination.Item>
          <Pagination.Previous
            accessibilityLabel="Previous page"
            className={linkClass}
            isDisabled={page === 1}
            onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
          </Pagination.Previous>
        </Pagination.Item>
        {[1, 2, 3].map((p) => (
          <Pagination.Item key={p}>
            <Pagination.Link
              className={p === page ? activeClass : linkClass}
              isActive={p === page}
              onPress={() => setPage(p)}>
              <Text className={p === page ? 'text-sm text-accent-foreground' : 'text-sm text-muted'}>
                {p}
              </Text>
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next
            accessibilityLabel="Next page"
            className={linkClass}
            isDisabled={page === 3}
            onPress={() => setPage((p) => p + 1)}>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
};
