import { BottomSheet, Button, Description } from '@nh-kng/react-native-heroui';

export function BottomSheetUsage() {
  return (
    <BottomSheet>
      <BottomSheet.Trigger>
        <Button>Share</Button>
      </BottomSheet.Trigger>
      <BottomSheet.Content>
        <BottomSheet.Handle />
        <BottomSheet.Header>
          <BottomSheet.Title>Share this album</BottomSheet.Title>
          <BottomSheet.Description>Anyone with the link can view it.</BottomSheet.Description>
        </BottomSheet.Header>
        <BottomSheet.Footer>
          <BottomSheet.Close>
            <Button>Copy link</Button>
          </BottomSheet.Close>
        </BottomSheet.Footer>
      </BottomSheet.Content>
    </BottomSheet>
  );
}
